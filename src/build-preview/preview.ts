import snapshots from "./snapshots.json";
import { decodeBuildLink, type Build } from "./tf1";

interface Entry {
  id: number;
  maxRank: number;
  en: string | null;
  ru: string | null;
}

interface Node {
  id: number;
  maxRank: number;
  unsupported: boolean;
  entries: Entry[];
  required: number[];
  sufficient: number[];
  gates: { points: number; nodes: number[] }[];
}

interface Tree {
  id: number;
  budget: number;
  nodes: Node[];
}

interface Snapshot {
  schemaVersion: 1;
  game: string;
  clientBuild: string;
  classToken: string;
  className: string;
  contentHash: string;
  trees: Tree[];
}

export type Preview =
  | {
      kind: "ready";
      code: string;
      classToken: string;
      className: string;
      clientBuild: string;
      spent: number;
      budget: number;
      talents: (Entry & { rank: number })[];
    }
  | { kind: "unavailable"; clientBuild: string; code: string }
  | {
      kind:
        "invalidLink" | "unsupportedFormat" | "invalidAllocation" | "badData";
    };

const manifest = new Map(Object.entries(snapshots));

async function digest(bytes: ArrayBuffer): Promise<string> {
  const sum = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(sum), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

function previewAllocation(
  snapshot: Snapshot,
  build: Build,
  code: string,
): Preview {
  const tree = snapshot.trees.find(({ id }) => id === build.treeId);
  if (!tree) return { kind: "invalidAllocation" };

  const nodes = new Map(tree.nodes.map((node) => [node.id, node]));
  const talents: (Entry & { rank: number })[] = [];
  const spent = build.allocations.reduce(
    (points, { rank }) => points + rank,
    0,
  );
  if (spent > tree.budget) return { kind: "invalidAllocation" };

  for (const { nodeId, entryId, rank } of build.allocations) {
    const node = nodes.get(nodeId);
    const entry = node?.entries.find(({ id }) => id === entryId);
    if (
      !node ||
      node.unsupported ||
      !entry ||
      rank > entry.maxRank ||
      rank > node.maxRank
    ) {
      return { kind: "invalidAllocation" };
    }
    talents.push({ ...entry, rank });
  }

  // VALID-1: grow the reachable ranks from empty. Purchases only add points
  // and activate edges, so a greedy closure reaches every purchasable rank.
  // EDGE-ACTIVE and EDGE-SUF mirror the mobile engine's provisional rules.
  const reached = new Map<number, number>();
  const rankOf = (id: number) => reached.get(id) ?? 0;
  const active = (id: number) =>
    rankOf(id) >= (nodes.get(id)?.maxRank ?? Infinity);
  let remaining = spent;
  while (remaining > 0) {
    const previous = remaining;
    for (const { nodeId, rank } of build.allocations) {
      const current = rankOf(nodeId);
      const node = nodes.get(nodeId);
      if (
        current >= rank ||
        !node ||
        !node.required.every(active) ||
        (node.sufficient.length > 0 && !node.sufficient.some(active)) ||
        !node.gates.every(
          ({ points, nodes }) =>
            nodes.reduce((sum, id) => sum + rankOf(id), 0) >= points,
        )
      )
        continue;
      reached.set(nodeId, current + 1);
      remaining--;
    }
    if (remaining === previous) return { kind: "invalidAllocation" };
  }

  return {
    kind: "ready",
    code,
    classToken: snapshot.classToken,
    className: snapshot.className,
    clientBuild: snapshot.clientBuild,
    spent,
    budget: tree.budget,
    talents,
  };
}

export async function loadPreview(
  url: URL,
  get: (path: string, init: RequestInit) => Promise<Response> = fetch,
  signal?: AbortSignal,
): Promise<Preview> {
  const decoded = decodeBuildLink(url);
  if (decoded.kind !== "decoded") return decoded;
  const { build, code } = decoded;
  const key = `${build.game}/${build.clientBuild}/${build.classToken}`;
  const record = manifest.get(key);
  if (!record)
    return { kind: "unavailable", clientBuild: build.clientBuild, code };

  try {
    const response = await get(`/build-data/${key}.json`, {
      redirect: "error",
      ...(signal && { signal }),
    });
    if (!response.ok) return { kind: "badData" };
    const bytes = await response.arrayBuffer();
    if ((await digest(bytes)) !== record.sha256) return { kind: "badData" };

    // Only the exact bytes emitted by the importer and pinned in the bundled
    // manifest reach JSON.parse. The importer validates the upstream schemas.
    const snapshot = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes),
    ) as Snapshot;
    if (
      snapshot.schemaVersion !== 1 ||
      snapshot.game !== build.game ||
      snapshot.clientBuild !== build.clientBuild ||
      snapshot.classToken !== build.classToken ||
      snapshot.contentHash !== record.contentHash ||
      snapshot.trees.length !== record.treeIds.length ||
      !record.treeIds.every((id) =>
        snapshot.trees.some((tree) => tree.id === id),
      )
    ) {
      return { kind: "badData" };
    }
    return previewAllocation(snapshot, build, code);
  } catch {
    return { kind: "badData" };
  }
}

import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { parse } from "node-html-parser";
import { describe, expect, it, vi } from "vitest";
import {
  buildAppHref,
  preferredBuildLocale,
} from "../src/build-preview/browser";
import { loadPreview } from "../src/build-preview/preview";
import snapshots from "../src/build-preview/snapshots.json";
import { decodeBuildLink } from "../src/build-preview/tf1";

const warrior =
  "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC1K6WT0ENT1A994JKTJVM40HMNV0TH96601088G40820411008206N3QGF90ABEE1AA";
const sameTree =
  "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC1K6CW0ENT1A994JKTJVM40HMNV0TH96601088G40820411008206N3QGF90BP6HBVT";
const currentPatch =
  "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC9K60WGENT1A994JKTJVM40HMNV0TH96601088G40820411008206N3QGF90B59WFNE";
const missing =
  "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3CE9S6WVGENT1A994JKTJVM40HMNV0TH96601088G40820411008206N3QGF909QP7CMF";
const emptyMage = "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC1K6WT08KA18X2XG200AYM31R0";

const site = "https://mythweld.com";
const link = (code: string) => new URL(`${site}/build#${code}`);
const earlierWarrior = snapshots["forever/1.60.1.70338/WARRIOR"];
const laterWarrior = snapshots["forever/1.60.1.70374/WARRIOR"];
const warriorLinks = [
  [warrior, "1.60.1.70374"],
  [sameTree, "1.60.1.70338"],
  [currentPatch, "1.60.1.71309"],
] as const;

async function fromDist(path: string): Promise<Response> {
  const raw = await readFile(new URL(`../dist${path}`, import.meta.url));
  return new Response(raw);
}

describe("TF1 link", () => {
  it.each([
    "",
    warrior.slice(0, -5),
    warrior.toLowerCase(),
    warrior.slice(0, -6) + "0" + warrior.slice(-5), // CRC
    warrior.slice(0, -1) + "B", // same bytes, noncanonical padding
    warrior + "0".repeat(1024),
    "%54" + warrior.slice(1),
    warrior + "%20",
    warrior + "#other",
  ])(
    "rejects malformed or noncanonical fragments before fetching (%s)",
    async (code) => {
      const get = vi.fn();
      expect(await loadPreview(link(code), get)).toEqual({
        kind: "invalidLink",
      });
      expect(get).not.toHaveBeenCalled();
    },
  );

  it.each(["?x=1", "?"])("rejects query delimiters (%s)", (query) => {
    expect(
      decodeBuildLink(new URL(`${site}/build${query}#${warrior}`)),
    ).toEqual({
      kind: "invalidLink",
    });
  });

  it("requires HTTPS outside the local preview", () => {
    expect(
      decodeBuildLink(new URL(`http://mythweld.com/build#${warrior}`)),
    ).toEqual({
      kind: "invalidLink",
    });
  });

  it("reports an unsupported TF format separately", () => {
    expect(decodeBuildLink(link("TF2"))).toEqual({
      kind: "unsupportedFormat",
    });
  });

  it("decodes the published escaped-rank vector", () => {
    const vector =
      "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC1K6CW08KA18X2XG202MAX0D5CK30K9H4RRR00XR58858";
    expect(decodeBuildLink(link(vector))).toMatchObject({
      kind: "decoded",
      build: {
        clientBuild: "1.60.1.70338",
        classToken: "MAGE",
        allocations: [
          { nodeId: 105762, entryId: 130491, rank: 5 },
          { nodeId: 105800, entryId: 105799, rank: 200 },
        ],
      },
    });
  });
});

describe("open in TalentForge", () => {
  it.each([warrior, missing])(
    "uses the original fragment when the subdomain is ready",
    async (code) => {
      const result = await loadPreview(link(code), fromDist);
      const href = buildAppHref(result, "mythweld.com", true);
      expect(href).toBe(`https://open.mythweld.com/build#${code}`);
      expect(buildAppHref(result, "mythweld.com", false)).toBeUndefined();
      expect(buildAppHref(result, "open.mythweld.com", true)).toBeUndefined();
      expect(await loadPreview(new URL(href!), fromDist)).toEqual(result);
    },
  );

  it.each(["", warrior.slice(0, -5)])(
    "hides the action for an unusable fragment %j",
    async (code) => {
      const get = vi.fn(fromDist);
      const result = await loadPreview(
        new URL(`https://open.mythweld.com/build#${code}`),
        get,
      );
      expect(result.kind).toBe("invalidLink");
      expect(get).not.toHaveBeenCalled();
      expect(buildAppHref(result, "mythweld.com", true)).toBeUndefined();
    },
  );
});

describe("static build datasets", () => {
  it("ships every indexed snapshot under the SHA-256 of its exact bytes", async () => {
    for (const [key, record] of Object.entries(snapshots)) {
      expect(record.url).toBe(`/build-data/${key}.${record.sha256}.json`);
      const response = await fromDist(record.url);
      const hash = createHash("sha256")
        .update(new Uint8Array(await response.arrayBuffer()))
        .digest("hex");
      expect(hash, record.url).toBe(record.sha256);
    }
  });

  it("has EN and RU standalone pages without indexable shell URLs", async () => {
    for (const [prefix, locale] of [
      ["", "en"],
      ["ru/", "ru"],
    ]) {
      const doc = parse(
        await readFile(
          new URL(`../dist/${prefix}build/index.html`, import.meta.url),
          "utf8",
        ),
      );
      expect(doc.querySelector("html")?.getAttribute("lang")).toBe(locale);
      expect(doc.querySelectorAll("h1")).toHaveLength(1);
      expect(
        doc.querySelector('meta[name="robots"]')?.getAttribute("content"),
      ).toBe("noindex");
    }
  });

  it.each(warriorLinks)("opens Warrior TF1 %s", async (code, version) => {
    const get = vi.fn(fromDist);
    const result = await loadPreview(link(code), get);
    const record = snapshots[`forever/${version}/WARRIOR`];
    expect(get).toHaveBeenCalledExactlyOnceWith(record.url, {
      redirect: "error",
    });
    expect(result).toMatchObject({
      kind: "ready",
      code,
      clientBuild: version,
      className: "Warrior",
      spent: 13,
      budget: 51,
      talents: [
        { en: "Booming Voice", ru: "Луженая глотка", rank: 2, maxRank: 5 },
        { en: "Cruelty", ru: "Безжалостность", rank: 2, maxRank: 5 },
        {
          en: "Improved Rend",
          ru: "Улучшенное кровопускание",
          rank: 2,
          maxRank: 3,
        },
        { en: "Deflection", ru: "Отражение", rank: 2, maxRank: 5 },
        {
          en: "Improved Heroic Strike",
          ru: "Улучшенный удар героя",
          rank: 2,
          maxRank: 3,
        },
        {
          en: "Improved Bloodrage",
          ru: "Улучшенная кровавая ярость",
          rank: 1,
          maxRank: 2,
        },
        {
          en: "Shield Specialization",
          ru: "Специализация на щитах",
          rank: 1,
          maxRank: 5,
        },
        { en: "Iron Will", ru: "Железная воля", rank: 1, maxRank: 5 },
      ],
    });
  });

  it("ships indistinguishable Warrior trees for the two historical builds", async () => {
    const earlier = await (await fromDist(earlierWarrior.url)).json();
    const later = await (await fromDist(laterWarrior.url)).json();
    expect(earlier.trees).toEqual(later.trees);
    expect(earlier.clientBuild).not.toBe(later.clientBuild);
  });

  it("renders a zero-point allocation with its own budget", async () => {
    expect(await loadPreview(link(emptyMage), fromDist)).toMatchObject({
      kind: "ready",
      className: "Mage",
      spent: 0,
      budget: 51,
      talents: [],
    });
  });

  it("keeps the original code and exact version if the set is absent", async () => {
    const get = vi.fn();
    expect(await loadPreview(link(missing), get)).toEqual({
      kind: "unavailable",
      code: missing,
      clientBuild: "1.60.1.69977",
    });
    expect(get).not.toHaveBeenCalled();
  });

  it("rejects swapped, corrupt and missing files for a known dataset", async () => {
    const wrongVersion = () => fromDist(earlierWarrior.url);
    const changedBytes = async () =>
      new Response((await (await fromDist(laterWarrior.url)).text()) + "\n");
    for (const get of [
      wrongVersion,
      changedBytes,
      async () => new Response(null, { status: 404 }),
    ]) {
      expect(await loadPreview(link(warrior), get)).toEqual({
        kind: "badData",
      });
    }
  });

  it.each([
    [
      "wrong tree",
      "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC1K6WT0ENT1A994JKTJVR40HMNV0TH96601088G40820411008206N3QGF909JB1T5J",
    ],
    [
      "wrong entry",
      "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC1K6WT0ENT1A994JKTJVM403MNV0TRS6673E9H9P",
    ],
    [
      "excess rank",
      "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC1K6WT0ENT1A994JKTJVM403MNV0TK9667T3FBPW",
    ],
    [
      "tier gate",
      "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC1K6WT0ENT1A994JKTJVM403RXV0TGS661GE8AY6",
    ],
    [
      "sufficient prerequisite",
      "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC1K6WT0ENT1A994JKTJVM40SPDV0TGS6602080G6081041G2081081G4083042G20YP4E2ZA0EK8BHKY",
    ],
    [
      "overspending",
      "TF1043PCVVJCNV6AWGC64Q3CC1E64Q3EC1K6WT0ENT1A994JKTJVM415MNV0TJS6603040G60G5040G40G10C0G2083040G20G20M0G4083042G20YP4E2ZA0EE0BH2A1A6V3KG",
    ],
  ])("rejects a structurally valid code with %s", async (_, code) => {
    expect(decodeBuildLink(link(code)).kind).toBe("decoded");
    expect(await loadPreview(link(code), fromDist)).toEqual({
      kind: "invalidAllocation",
    });
  });
});

it("uses the first supported browser language and falls back to English", () => {
  expect(preferredBuildLocale(["fr-FR", "ru-RU", "en-GB"])).toBe("ru");
  expect(preferredBuildLocale(["EN-gb", "ru-RU"])).toBe("en");
  expect(preferredBuildLocale(["ja", "de-DE"])).toBe("en");
});

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const PREFIX = "TF1";
const MAX_ID = 0x7fffffffn;

export interface Allocation {
  nodeId: number;
  entryId: number;
  rank: number;
}

export interface Build {
  game: string;
  clientBuild: string;
  classToken: string;
  treeId: number;
  allocations: Allocation[];
}

export type DecodedLink =
  | { kind: "decoded"; code: string; build: Build }
  | { kind: "invalidLink" | "unsupportedFormat" };

class InvalidCode extends Error {}

function fromBase32(body: string): Uint8Array {
  const bytes = new Uint8Array(Math.floor((body.length * 5) / 8));
  let bits = 0;
  let available = 0;
  let offset = 0;
  for (const char of body) {
    const digit = ALPHABET.indexOf(char);
    if (digit < 0) throw new InvalidCode();
    bits = (bits << 5) | digit;
    available += 5;
    if (available >= 8) {
      available -= 8;
      bytes[offset++] = bits >>> available;
      bits &= (1 << available) - 1;
    }
  }
  if (available >= 5 || bits !== 0 || bytes.length <= 4) {
    throw new InvalidCode();
  }
  return bytes;
}

function readPayload(code: string): Uint8Array {
  const bytes = fromBase32(code.slice(PREFIX.length));
  const size = bytes.length - 4;
  const stored = new DataView(bytes.buffer).getUint32(size);
  const payload = bytes.subarray(0, size);
  const checksumInput = new Uint8Array(PREFIX.length + size);
  checksumInput.set(new TextEncoder().encode(PREFIX));
  checksumInput.set(payload, PREFIX.length);

  // IEEE CRC-32, including the version prefix (build-sharing.md §2).
  let crc = 0xffffffff;
  for (const byte of checksumInput) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  if (~crc >>> 0 !== stored) throw new InvalidCode();
  return payload;
}

class Reader {
  private offset = 0;

  constructor(private readonly bytes: Uint8Array) {}

  private byte(): number {
    const value = this.bytes[this.offset++];
    if (value === undefined) throw new InvalidCode();
    return value;
  }

  varint(): bigint {
    let value = 0n;
    for (let index = 0; index < 8; index++) {
      const byte = this.byte();
      value |= BigInt(byte & 0x7f) << BigInt(7 * index);
      if (byte < 0x80) {
        if (index > 0 && byte === 0) throw new InvalidCode();
        return value;
      }
    }
    throw new InvalidCode();
  }

  identity(): string {
    const length = this.varint();
    if (length < 1n || length > 32n) throw new InvalidCode();
    let value = "";
    for (let index = 0; index < Number(length); index++) {
      value += String.fromCharCode(this.byte());
    }
    if (!/^[A-Za-z0-9]/.test(value) || /[^A-Za-z0-9._-]/.test(value)) {
      throw new InvalidCode();
    }
    return value;
  }

  get done(): boolean {
    return this.offset === this.bytes.length;
  }
}

function positiveId(value: bigint): number {
  if (value < 1n || value > MAX_ID) throw new InvalidCode();
  return Number(value);
}

function decodePayload(reader: Reader): Build {
  const game = reader.identity();
  const clientBuild = reader.identity();
  const classToken = reader.identity();
  const treeId = positiveId(reader.varint());
  const count = reader.varint();
  if (count > 128n) throw new InvalidCode();

  const allocations: Allocation[] = [];
  const entries = new Set<number>();
  let node = 0n;
  let offset = 0n;
  for (let index = 0; index < Number(count); index++) {
    const delta = reader.varint();
    if (delta === 0n) throw new InvalidCode();
    node += delta;
    const nodeId = positiveId(node);
    const head = reader.varint();
    const zigzag = head >> 3n;
    offset += (zigzag >> 1n) ^ -(zigzag & 1n);
    const entryId = positiveId(node + offset);
    const inlineRank = head & 7n;
    const rank = inlineRank || reader.varint() + 8n;
    if (rank > 255n || entries.has(entryId)) throw new InvalidCode();
    entries.add(entryId);
    allocations.push({ nodeId, entryId, rank: Number(rank) });
  }
  if (!reader.done) throw new InvalidCode();
  return { game, clientBuild, classToken, treeId, allocations };
}

export function decodeBuildLink(url: URL): DecodedLink {
  const code = url.hash.slice(1);
  const localHttp =
    url.protocol === "http:" &&
    ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  // Accept directory-host equivalents after trailing-slash normalization.
  // Read the serialized URL to also reject a bare query delimiter.
  if (
    (url.protocol !== "https:" && !localHttp) ||
    !/^\/(?:ru\/)?build\/?$/.test(url.pathname) ||
    url.href.split("#", 1)[0]?.includes("?") ||
    code.length < 3 ||
    code.length > 1024 ||
    !code.startsWith("TF") ||
    /[^A-Z0-9]/.test(code)
  ) {
    return { kind: "invalidLink" };
  }
  if (!code.startsWith(PREFIX)) return { kind: "unsupportedFormat" };
  try {
    const reader = new Reader(readPayload(code));
    if (reader.varint() !== 1n) return { kind: "unsupportedFormat" };
    return { kind: "decoded", code, build: decodePayload(reader) };
  } catch (error) {
    if (error instanceof InvalidCode) return { kind: "invalidLink" };
    throw error;
  }
}

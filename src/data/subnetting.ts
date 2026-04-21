// Subnetting drill generators — produce fresh problems on demand.

export type SubnetDrillType =
  | "hostsFromPrefix"
  | "prefixFromHosts"
  | "subnetsFromBorrowed"
  | "maskFromPrefix"
  | "prefixFromMask"
  | "binToDec"
  | "decToBin";

export interface SubnetDrill {
  id: string;
  type: SubnetDrillType;
  prompt: string;
  answer: string;
  explanation: string;
}

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

const prefixToMask = (prefix: number) => {
  const full = 0xffffffff;
  const mask = (full << (32 - prefix)) >>> 0;
  return [
    (mask >>> 24) & 0xff,
    (mask >>> 16) & 0xff,
    (mask >>> 8) & 0xff,
    mask & 0xff,
  ].join(".");
};

const octetToBin = (n: number) => n.toString(2).padStart(8, "0");
const binToDec = (b: string) => parseInt(b, 2);

let idCounter = 0;
const nextId = () => `drill-${Date.now()}-${idCounter++}`;

export function generateDrill(type?: SubnetDrillType): SubnetDrill {
  const types: SubnetDrillType[] = [
    "hostsFromPrefix",
    "prefixFromHosts",
    "subnetsFromBorrowed",
    "maskFromPrefix",
    "prefixFromMask",
    "binToDec",
    "decToBin",
  ];
  const t = type ?? types[rand(0, types.length - 1)];

  switch (t) {
    case "hostsFromPrefix": {
      const prefix = rand(20, 30);
      const hostBits = 32 - prefix;
      const hosts = Math.pow(2, hostBits) - 2;
      return {
        id: nextId(),
        type: t,
        prompt: `How many USABLE hosts does a /${prefix} subnet provide?`,
        answer: `${hosts}`,
        explanation: `Host bits = 32 - ${prefix} = ${hostBits}. Usable hosts = 2^${hostBits} - 2 = ${hosts}.`,
      };
    }
    case "prefixFromHosts": {
      const needed = [10, 14, 25, 30, 45, 50, 62, 100, 126, 200][rand(0, 9)];
      let h = 1;
      while (Math.pow(2, h) - 2 < needed) h++;
      const prefix = 32 - h;
      return {
        id: nextId(),
        type: t,
        prompt: `You need at least ${needed} usable hosts per subnet. What is the MINIMUM prefix length (/N) that works, starting inside a Class C /24?`,
        answer: `/${prefix}`,
        explanation: `Find min h where 2^h - 2 >= ${needed}. That gives h = ${h} host bits, so prefix = 32 - ${h} = /${prefix}.`,
      };
    }
    case "subnetsFromBorrowed": {
      const borrowed = rand(2, 6);
      const subnets = Math.pow(2, borrowed);
      return {
        id: nextId(),
        type: t,
        prompt: `You borrow ${borrowed} bits from the host portion. How many subnets can you create?`,
        answer: `${subnets}`,
        explanation: `# subnets = 2^(bits borrowed) = 2^${borrowed} = ${subnets}.`,
      };
    }
    case "maskFromPrefix": {
      const prefix = rand(16, 30);
      return {
        id: nextId(),
        type: t,
        prompt: `Give the dotted-decimal subnet mask for /${prefix}.`,
        answer: prefixToMask(prefix),
        explanation: `Write ${prefix} ones then ${32 - prefix} zeros in binary, group into octets, convert: ${prefixToMask(prefix)}.`,
      };
    }
    case "prefixFromMask": {
      const prefix = rand(16, 30);
      return {
        id: nextId(),
        type: t,
        prompt: `What is the CIDR prefix for subnet mask ${prefixToMask(prefix)}?`,
        answer: `/${prefix}`,
        explanation: `Count the 1-bits in the binary mask: ${prefix} ones → /${prefix}.`,
      };
    }
    case "binToDec": {
      const n = rand(1, 254);
      const bin = octetToBin(n);
      return {
        id: nextId(),
        type: t,
        prompt: `Convert binary octet ${bin} to decimal.`,
        answer: `${n}`,
        explanation: `Bit weights 128 64 32 16 8 4 2 1. Sum where bit is 1 → ${n}.`,
      };
    }
    case "decToBin": {
      const n = rand(1, 254);
      return {
        id: nextId(),
        type: t,
        prompt: `Convert decimal ${n} to an 8-bit binary octet.`,
        answer: octetToBin(n),
        explanation: `Greedily subtract powers of 2 from 128 down to 1 — ${n} → ${octetToBin(n)}.`,
      };
    }
  }
}

// Normalize user answers for comparison (handle /, spaces, case, leading 0s).
export function isCorrect(drill: SubnetDrill, raw: string): boolean {
  const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, "").replace(/^\/+/, "");
  const expected = norm(drill.answer);
  const given = norm(raw);
  return given === expected;
}

export { prefixToMask, octetToBin, binToDec };

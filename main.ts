// Entrants entry: hand BOUNTY.json to the grader, nothing more.
// The house counts the named bounties' entrants itself; this program
// only proves the file next to it is well formed and copies it out.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "BOUNTY.json");
const raw = readFileSync(source, "utf8");

type BountyFile = { bounties: string[] };

function checkShape(value: unknown): BountyFile {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("BOUNTY.json must be a JSON object");
  }
  const list = (value as Record<string, unknown>).bounties;
  if (!Array.isArray(list) || list.length < 1 || list.length > 100) {
    throw new Error("BOUNTY.json must name between 1 and 100 bounties");
  }
  for (const item of list) {
    if (typeof item !== "string" || item.trim() === "") {
      throw new Error("every bounty entry must be a non-empty string");
    }
    if (!/^https:\/\/make\.fun\/(bounty|c)\/[a-z0-9][a-z0-9-]*$/.test(item.trim())) {
      throw new Error(`not a make.fun bounty address: ${item}`);
    }
  }
  if (new Set(list).size !== list.length) {
    throw new Error("BOUNTY.json names the same bounty twice");
  }
  return { bounties: list as string[] };
}

const parsed = checkShape(JSON.parse(raw) as unknown);
console.log(`BOUNTY.json names ${parsed.bounties.length} bounty(ies)`);

// The grader hands us an output directory; beside the script is the
// fallback so a plain local run still leaves a copy to inspect.
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim()
  ? process.env.MAKEFUN_OUTPUT_DIR.trim()
  : join(here, "output");
mkdirSync(outDir, { recursive: true });
const dest = join(outDir, "BOUNTY.json");
writeFileSync(dest, `${JSON.stringify(parsed, null, 2)}\n`, "utf8");
for (const address of parsed.bounties) console.log(`named: ${address}`);
console.log(`wrote ${dest}`);

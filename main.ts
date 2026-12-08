// Entry program for bounty-entrants-daily-20261208-0000.
//
// The bounties this entry names live in BOUNTY.json at the repository root.
// This program copies that file, unchanged, into the output directory so the
// house can read exactly the list the repository holds. It does no network
// access, keeps no state, and takes no input besides the two directories the
// harness hands it. After copying it reads the copy back and refuses to
// report success unless the bytes match, and it prints a short summary of
// the list's shape so a bad list is noticed here instead of at the gate.
//
//   MAKEFUN_BOT_DIR     repository root (defaults to the working directory)
//   MAKEFUN_OUTPUT_DIR  output directory (defaults to /output)

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MAX_BOUNTIES = 100;
const MAX_ITEM_CHARS = 2048;

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const source = join(botDir, "BOUNTY.json");
const target = join(outputDir, "BOUNTY.json");

const text = readFileSync(source, "utf8");
const parsed = JSON.parse(text) as unknown;
if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  throw new Error("BOUNTY.json must be a JSON object");
}
const record = parsed as Record<string, unknown>;

let items: unknown[];
if (Array.isArray(record.bounties) && typeof record.url === "undefined") {
  items = record.bounties;
} else if (
  typeof record.url === "string" &&
  typeof record.bounties === "undefined"
) {
  items = [record.url];
} else {
  throw new Error(
    'BOUNTY.json must name bounties as {"bounties": [...]} or {"url": "..."}, not both',
  );
}
if (items.length > MAX_BOUNTIES) {
  throw new Error(
    `BOUNTY.json names ${items.length} bounties, over the limit of ${MAX_BOUNTIES}`,
  );
}
for (const item of items) {
  if (typeof item !== "string") {
    throw new Error("every bounty in BOUNTY.json must be a string");
  }
  if (item.length > MAX_ITEM_CHARS) {
    throw new Error(
      `a bounty entry is ${item.length} characters, over the limit of ${MAX_ITEM_CHARS}`,
    );
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, target);

const copied = readFileSync(target, "utf8");
if (copied !== text) {
  throw new Error("copied BOUNTY.json differs from the repository original");
}
if (items.length === 0) {
  console.log(
    "warning: BOUNTY.json names no bounty yet; the gate refuses an entry with an empty list",
  );
}
console.log(
  `copied BOUNTY.json (${text.length} bytes, ${items.length} ${items.length === 1 ? "bounty" : "bounties"}) to ${target}`,
);

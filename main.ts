import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PITCH = [
  "Name: Inbox Zero: The Last Email",
  "Hook: You are a medieval knight whose sword is a reply-all button, questing to slay the inbox dragon that never empties.",
  "Core loop: In the first 30 seconds you triage three emails, deflect a meeting invite, and behead a spam dragon before it multiplies.",
  "Why replay: Every run reshuffles the emails, the boss's moods, and the dragon's weak spots, so no two Mondays ever play the same.",
].join("\n");

function validate(text: string): void {
  const lines = text.split("\n");
  if (lines.length !== 4 || lines.some((l) => l.trim().length === 0)) {
    throw new Error("entry must be exactly four non-empty lines");
  }
  if (text.length > 800) {
    throw new Error(`entry is ${text.length} characters, over the 800 limit`);
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > 120) {
    throw new Error(`entry is ${words} words, over the 120-word limit`);
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

validate(PITCH);

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, PITCH + "\n");

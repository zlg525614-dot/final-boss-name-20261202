import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const BOSS_NAME = "The Last Autarch";

function validateEntry(name: string): string {
  const chars = [...name];
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (name !== name.trim() || /[\r\n\t]/.test(name)) {
    throw new Error("Entry must not contain surrounding whitespace or control characters.");
  }
  if (chars.length < 1 || chars.length > 60) {
    throw new Error(`Entry length ${chars.length} is outside the 1..60 character limit.`);
  }
  if (words.length < 1 || words.length > 3) {
    throw new Error(`Entry word count ${words.length} is outside the 1..3 word limit.`);
  }

  return name;
}

const entry = validateEntry(BOSS_NAME);
mkdirSync(OUTPUT_DIR, { recursive: true, mode: 0o755 });
writeFileSync(OUTPUT_PATH, Buffer.from(entry, "utf8"), { mode: 0o644 });
chmodSync(OUTPUT_PATH, 0o644);

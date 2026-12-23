// Validator for the Boost X edition 20261222-2000 entry.
// Play code makefun-falconer-veranda-unicorn belongs to this edition.
// It reads POSTS.json beside this file and confirms the entry list:
// exactly four distinct https://x.com/FazeaNiki71764/status/<id> URLs.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const parsed = JSON.parse(readFileSync(join(folder, "POSTS.json"), "utf8"));
const list: unknown[] = Array.isArray(parsed.posts) ? parsed.posts : [];
const pattern = /^https:\/\/x\.com\/FazeaNiki71764\/status\/\d+$/;
const unique = new Set<string>();
for (const entry of list) {
  if (typeof entry !== "string" || !pattern.test(entry)) {
    throw new Error(`invalid Boost post URL: ${String(entry)}`);
  }
  unique.add(entry);
}
if (list.length !== 4 || unique.size !== 4) {
  throw new Error(`need 4 unique posts, got ${list.length}/${unique.size}`);
}
console.log("Boost 1222 entry OK: four unique quote posts validated");
for (const url of unique) console.log(url);

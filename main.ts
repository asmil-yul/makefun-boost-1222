// Entry check for the 1222 Boost edition (falconer-veranda-unicorn).
// Reads the post list, guards its shape, and prints a numbered summary.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const folder = dirname(fileURLToPath(import.meta.url));
const parsed = JSON.parse(readFileSync(join(folder, "POSTS.json"), "utf8")) as {
  posts?: unknown;
};
const entries: unknown[] = Array.isArray(parsed.posts) ? parsed.posts : [];

function fail(message: string): never {
  throw new Error(`Boost 1222 list invalid: ${message}`);
}

if (entries.length !== 4) fail(`want 4 quote posts, saw ${entries.length}`);

const unique = new Map<string, number>();
entries.forEach((entry, index) => {
  if (typeof entry !== "string") fail(`item ${index + 1} is not text`);
  const parsedUrl = new URL(entry);
  const shape = /^\/FazeaNiki71764\/status\/[0-9]+$/;
  if (parsedUrl.protocol !== "https:") fail(`item ${index + 1} is not https`);
  if (parsedUrl.hostname !== "x.com") fail(`item ${index + 1} is not on x.com`);
  if (!shape.test(parsedUrl.pathname)) fail(`item ${index + 1} has a wrong path`);
  if (unique.has(entry)) fail(`item ${index + 1} repeats an earlier post`);
  unique.set(entry, index + 1);
});

console.log(`Boost 1222 ready: ${unique.size} distinct quote posts verified`);
for (const [link, position] of unique) console.log(`  ${position}) ${link}`);
console.log("Play code makefun-falconer-veranda-unicorn; pool posts liked first.");

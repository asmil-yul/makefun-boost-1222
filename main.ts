// Boost X 20261222-2000 entry validator.
// Play code: makefun-falconer-veranda-unicorn
// Checks POSTS.json holds exactly four unique quote-post URLs
// from the single account that posted them, then prints them in order.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };
const posts: unknown[] = Array.isArray(data.posts) ? data.posts : [];

if (posts.length !== 4) {
  throw new Error(`expected exactly 4 posts, found ${posts.length}`);
}

const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string") throw new Error("post entry is not a string");
  const url = new URL(post);
  if (url.protocol !== "https:" || url.hostname !== "x.com") {
    throw new Error(`unexpected post URL: ${post}`);
  }
  if (!/^\/FazeaNiki71764\/status\/\d+$/.test(url.pathname)) {
    throw new Error(`unexpected post path: ${url.pathname}`);
  }
  if (seen.has(post)) throw new Error(`duplicate post: ${post}`);
  seen.add(post);
}

console.log(`validated ${seen.size} unique Boost 1222 quote posts by @FazeaNiki71764 (play code makefun-falconer-veranda-unicorn) — OK`);
[...seen].forEach((post, i) => console.log(`post ${i + 1}: ${post}`));

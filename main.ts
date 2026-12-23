import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8")) as { posts?: unknown };
const posts = Array.isArray(data.posts) ? data.posts : [];
if (posts.length !== 4) throw new Error(`expected 4 posts, found ${posts.length}`);
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== "string") throw new Error("post is not a string");
  const url = new URL(post);
  if (url.hostname !== "x.com") throw new Error(`bad host ${url.hostname}`);
  if (!url.pathname.startsWith("/FazeaNiki71764/status/")) throw new Error(`bad path ${url.pathname}`);
  if (seen.has(post)) throw new Error(`duplicate ${post}`);
  seen.add(post);
}
console.log(`validated ${posts.length} unique Boost 1222 posts by @FazeaNiki71764 — OK`);
for (const [index, post] of posts.entries()) console.log(`${index + 1}. ${post}`);

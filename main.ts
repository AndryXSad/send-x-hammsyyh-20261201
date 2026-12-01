// send-x-hammsyyh — make.fun program/v1 entrypoint.
//
// Single purpose: take this repo's POST.json (the X post's address) and
// place an exact copy of it in the grader's output directory. The program
// reads one file, validates its shape, and writes one file. Nothing else.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const postPath = join(botDir, "POST.json");
const raw = readFileSync(postPath);

let post: unknown;
try {
  post = JSON.parse(raw.toString("utf8"));
} catch {
  throw new Error("POST.json is not valid JSON");
}

if (typeof post !== "object" || post === null || Array.isArray(post)) {
  throw new Error("POST.json must be a JSON object");
}
const url = (post as { url?: unknown }).url;
if (typeof url !== "string" || !/^https:\/\/(x\.com|twitter\.com)\//.test(url)) {
  throw new Error("POST.json must carry a url string for an X post");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POST.json"), raw);
console.log("MAIN-OK");

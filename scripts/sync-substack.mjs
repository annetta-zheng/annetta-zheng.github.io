// Pull posts from the Substack feed into src/content/blogs as markdown.
//
//   npm run sync               add new Substack posts; never touches files that already exist
//   npm run sync -- --force    also refresh synced posts: title, date, teaser, summary and body come
//                              from Substack again; draft, unlock and other fields are kept
//   npm run sync -- --dry-run  show what would change, write nothing
//   --feed <url|file>  --out <dir>   for testing
//
// Two frontmatter fields, two meanings:
//   source: substack   this script wrote the file, so --force may rewrite it
//   substack: <url>    the post is also on Substack. Safe to add by hand to a post written here: it
//                      shows the "Discuss on Substack" link and stops sync from adding a second copy.
//
// Exits with 1 when the feed cannot be read or any post fails; the other posts are still synced.
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { parseFeed, toPost, render, readFields, fieldValue, sameUrl } from "./substack.mjs";

const { values: opts } = parseArgs({
  options: {
    force: { type: "boolean", default: false },
    "dry-run": { type: "boolean", default: false },
    feed: { type: "string", default: "https://annettazheng.substack.com/feed" },
    out: { type: "string", default: "src/content/blogs" },
  },
});
const dry = opts["dry-run"];

async function readFeed(source) {
  if (!/^https?:/.test(source)) return parseFeed(await readFile(source, "utf8"));
  const res = await fetch(source, { headers: { "user-agent": "site-sync" }, signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`the server answered ${res.status}`);
  return parseFeed(await res.text());
}

/** Every post already in `dir`: its text, whether sync wrote it, and the Substack post it belongs to. */
async function readExisting(dir) {
  const names = await readdir(dir).catch((e) => { if (e.code === "ENOENT") return []; throw e; });
  return Promise.all(names.filter((f) => f.endsWith(".md")).map(async (file) => {
    const text = await readFile(path.join(dir, file), "utf8");
    const fields = readFields(text);
    return { file, text, url: sameUrl(fieldValue(fields, "substack")), synced: fieldValue(fields, "source") === "substack" };
  }));
}

let items;
try {
  items = await readFeed(opts.feed);
} catch (e) {
  console.error(`Could not read ${opts.feed}: ${e.message}. Nothing was changed.`);
  process.exit(1);
}

const existing = await readExisting(opts.out);
const count = { added: 0, updated: 0, unchanged: 0, skipped: 0, failed: 0 };
if (!dry) await mkdir(opts.out, { recursive: true });

for (const item of items) {
  try {
    const post = toPost(item);
    const match = existing.find((e) => e.url === sameUrl(post.url));
    const file = match?.file ?? `${post.slug}.md`;

    if (!match && existing.some((e) => e.file === file)) {
      console.warn(`skip    ${file}: a post written here already uses this name. If it is the same post, add substack: "${post.url}" to it`);
      count.skipped++;
      continue;
    }
    if (match && !(opts.force && match.synced)) { count.unchanged++; continue; }

    const md = render(post, match?.text);
    // "wx" refuses to replace a file that was not there when we looked.
    if (!dry) await writeFile(path.join(opts.out, file), md, { flag: match ? "w" : "wx" });
    const note = (post.embeds ? `  (${post.embeds} embed${post.embeds > 1 ? "s" : ""} turned into links)` : "")
      + (post.preview ? "  (paid post: only the preview is in the feed)" : "");
    console.log(`${match ? "update" : "add   "}  ${file}  ${post.date}  ${post.title}${note}`);
    match ? count.updated++ : count.added++;
  } catch (e) {
    console.error(`fail    ${item.link ?? "(no link)"}: ${e.message}`);
    count.failed++;
  }
}

console.log(`\n${items.length} in feed: ${Object.entries(count).map(([k, n]) => `${n} ${k}`).join(", ")}${dry ? ". Dry run, nothing written" : ""}`);
if (count.failed) process.exitCode = 1;

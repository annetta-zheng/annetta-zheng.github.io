// npm test. Runs the real command on made-up feeds, in temporary folders.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, readdir, writeFile } from "node:fs/promises";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const SCRIPT = path.join(import.meta.dirname, "sync-substack.mjs");
const SITE = "https://annettazheng.substack.com/p/";

const item = (slug, { title = slug, description = "A subtitle here.", html = "<p>Body.</p>", date = "Tue, 01 Dec 2026 12:00:00 GMT" } = {}) =>
  `<item><title><![CDATA[${title}]]></title><description><![CDATA[${description}]]></description><link>${SITE}${slug}</link>` +
  `<pubDate>${date}</pubDate><content:encoded><![CDATA[${html}]]></content:encoded></item>`;
const rss = (...items) => `<?xml version="1.0"?><rss version="2.0"><channel><title>T</title>${items.join("")}</channel></rss>`;

const sync = (...args) => new Promise((done) =>
  execFile(process.execPath, [SCRIPT, ...args], (err, stdout, stderr) => done({ code: err?.code ?? 0, out: stdout + stderr })));

async function setup(xml) {
  const dir = await mkdtemp(path.join(os.tmpdir(), "sync-"));
  const feed = path.join(dir, "feed.xml"), out = path.join(dir, "blogs");
  if (xml) await writeFile(feed, xml);
  return { feed, out, run: (...a) => sync("--feed", feed, "--out", out, ...a), read: (f) => readFile(path.join(out, f), "utf8"), write: (f, s) => writeFile(path.join(out, f), s) };
}
async function convert(html, extra) {
  const s = await setup(rss(item("post", { html, ...extra })));
  const r = await s.run();
  assert.equal(r.code, 0, r.out);
  const md = await s.read("post.md");
  return { md, body: md.split("\n---\n\n")[1].trim(), out: r.out };
}

test("adds new posts, and a second run changes nothing", async () => {
  const s = await setup(rss(item("a"), item("b")));
  assert.match((await s.run()).out, /2 added/);
  const before = await s.read("a.md");
  assert.equal(before, `---\ntitle: "a"\ndate: 2026-12-01\nteaser: "A subtitle here."\nsummary: "A subtitle here."\ndraft: false\nsource: substack\nsubstack: "${SITE}a"\n---\n\nBody.\n`);
  assert.match((await s.run()).out, /0 added, 0 updated, 2 unchanged/);
  assert.equal(await s.read("a.md"), before);
});

test("ordered lists, nested lists and two-paragraph items keep their structure", async () => {
  const { body } = await convert("<ol><li><p>one</p><ul><li><p>nested</p></li></ul></li><li><p>two</p><p>still two</p></li></ol>");
  assert.match(body, /^1\. {2}one\n\s*\n {4}- {3}nested/);
  assert.match(body, /\n2\. {2}two\n\s*\n {4}still two$/);
});

test("tags and entities written as text stay text; code is left alone", async () => {
  const { body } = await convert("<p>Use &lt;script&gt; or &amp;lt; here</p><p><code>&lt;b&gt;</code></p>");
  assert.equal(body, "Use &lt;script> or &amp;lt; here\n\n`<b>`");
});

test("titles and subtitles are decoded, and a numeric title keeps its zeros", async () => {
  const { md } = await convert("<p>x</p>", { title: "2.10", description: "Lenny&#8217;s &amp; <details> &mdash; ok" });
  assert.match(md, /^title: "2\.10"$/m);
  assert.match(md, /^summary: "Lenny’s & <details> — ok"$/m);
});

for (const description of ["", "..."]) {
  test(`with subtitle "${description}" the summary is the first sentence, not an image address`, async () => {
    const { md } = await convert('<figure><a href="https://x.com/i.png"><img src="https://x.com/i.png"></a></figure><h2>Head</h2><p>The <em>first</em> sentence of <a href="https://x.com">this</a> post. More.</p>', { description });
    assert.match(md, /^summary: "The first sentence of this post\."$/m);
  });
}

test("footnotes, tables, videos and empty embeds survive; Substack chrome does not", async () => {
  const { body, out } = await convert(
    '<p>Claim.<a class="footnote-anchor" id="footnote-anchor-1" href="#footnote-1">1</a></p>' +
    "<table><tr><td>cell</td></tr></table>" +
    '<div class="youtube-wrap" data-component-name="Youtube2ToDOM"><div><iframe src="https://www.youtube-nocookie.com/embed/ab-C_1?rel=0"></iframe></div></div>' +
    '<div class="native-video-embed" data-component-name="VideoPlaceholder"></div>' +
    '<div class="subscription-widget-wrap" data-component-name="SubscribeWidgetToDOM"><p>Subscribe now</p></div>' +
    '<div class="footnote"><a id="footnote-1" class="footnote-number" href="#footnote-anchor-1">1</a><div class="footnote-content"><p>Source.</p><p>More.</p></div></div>');
  assert.match(body, /^Claim\.\[\^1\]$/m);
  assert.match(body, /\[\^1\]: Source\.\n\n {4}More\.$/);
  assert.match(body, /<table>.*<td>cell<\/td>.*<\/table>/s);
  assert.ok(body.includes("(<https://www.youtube.com/watch?v=ab-C_1>)"));
  assert.ok(body.includes(`(<${SITE}post>)`));
  assert.doesNotMatch(body, /Subscribe now/);
  assert.match(out, /2 embeds turned into links/);
});

test("a paid post is reported as a preview and says where the rest is", async () => {
  const more = `<p> <a href="${SITE}post"> Read more </a> </p>`;
  const part = await convert(`<p>The free part of it.</p>${more}`);
  assert.equal(part.body, `The free part of it.\n\n[Continue reading on Substack](<${SITE}post>)`);
  assert.match(part.out, /only the preview is in the feed/);
  const none = await convert(more, { title: "All paid", description: "..." });
  assert.match(none.md, /^summary: "All paid"$/m);
});

test("--force refreshes Substack's fields and keeps the ones decided here", async () => {
  const s = await setup(rss(item("a", { title: "Old" })));
  await s.run();
  const unlock = '# mine\nunlock:\n  price: "$5"\n  includes:\n    - "x"\n';
  await s.write("a.md", (await s.read("a.md")).replace("draft: false\n", `draft: true\n${unlock}`));
  await writeFile(s.feed, rss(item("a", { title: "New", html: "<p>New body.</p>" })));
  assert.match((await s.run("--force")).out, /1 updated/);
  const md = await s.read("a.md");
  assert.match(md, /^title: "New"$/m);
  assert.match(md, /^draft: true$/m);
  assert.ok(md.includes(unlock));
  assert.ok(md.endsWith("\n---\n\nNew body.\n"));
});

test("a post written here is never rewritten or duplicated, even with --force", async () => {
  const s = await setup(rss(item("linked"), item("same-name")));
  await mkdir(s.out);
  const linked = `---\ntitle: "Mine"\nsubstack: '${SITE}linked/?utm_source=x'\n---\n\nMy words.\n`;
  const plain = `---\ntitle: "Mine"\n---\n\nsource: substack\nsubstack: ${SITE}same-name\n`; // only looks like frontmatter
  await s.write("my-own-name.md", linked);
  await s.write("same-name.md", plain);
  const r = await s.run("--force");
  assert.match(r.out, /0 added, 0 updated, 1 unchanged, 1 skipped/);
  assert.equal(await s.read("my-own-name.md"), linked);
  assert.equal(await s.read("same-name.md"), plain);
  assert.deepEqual((await readdir(s.out)).sort(), ["my-own-name.md", "same-name.md"]);
});

test("one bad post is reported and the rest still sync", async () => {
  const s = await setup(rss(item("bad", { date: "not a date" }), item("good")));
  const r = await s.run();
  assert.equal(r.code, 1);
  assert.match(r.out, /fail .*\/p\/bad: cannot read the date/);
  assert.match(r.out, /1 added.*1 failed/);
  assert.ok(existsSync(path.join(s.out, "good.md")));
});

test("a failed request or a page that is not a feed is an error, not an empty feed", async () => {
  const server = http.createServer((q, r) => { r.statusCode = q.url === "/html" ? 200 : 429; r.end("<html><body>Too many requests</body></html>"); });
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  try {
    const { out } = await setup();
    for (const [url, reason] of [["/429", /answered 429/], ["/html", /not an RSS feed/]]) {
      const r = await sync("--feed", `http://127.0.0.1:${server.address().port}${url}`, "--out", out);
      assert.equal(r.code, 1);
      assert.match(r.out, reason);
    }
    assert.ok(!existsSync(out));
  } finally { server.close(); }
});

test("an empty feed is fine", async () => {
  const r = await (await setup(rss())).run();
  assert.equal(r.code, 0);
  assert.match(r.out, /0 in feed/);
});

test("--dry-run writes nothing, and a mistyped option stops the run", async () => {
  const s = await setup(rss(item("a")));
  assert.match((await s.run("--dry-run")).out, /1 added.*nothing written/);
  assert.notEqual((await s.run("--dryrun")).code, 0);
  assert.ok(!existsSync(s.out));
});

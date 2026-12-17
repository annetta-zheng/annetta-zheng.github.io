// Turns a Substack RSS feed into posts, and posts into markdown files.
// Pure text in, text out: fetching and writing files happen in sync-substack.mjs.
import { XMLParser } from "fast-xml-parser";
import TurndownService from "turndown";

// Values stay text: a post titled "2.10" must not become the number 2.1.
const xmlParser = new XMLParser({ parseTagValue: false });

/** The feed's items. Throws when the text is not an RSS feed, so an error page never reads as "no posts". */
export function parseFeed(xml) {
  const channel = xmlParser.parse(xml)?.rss?.channel;
  if (!channel) throw new Error("the response is not an RSS feed");
  return [].concat(channel.item ?? []);
}

// Substack chrome that means nothing on this site.
const CHROME = /subscription-widget|subscribe-widget|button-wrapper|share-dialog|captioned-button|image-link-expand|restack|post-ufi|paywall/;
const isChrome = (n) => CHROME.test(n.getAttribute?.("class") ?? "");
const hasClass = (n, name) => (n.getAttribute?.("class") ?? "").split(/\s+/).includes(name);

// For a paid post the feed carries only a preview, ending in a "Read more" link back to the post.
const isReadMore = (n) => n.nodeName === "A" && n.textContent.trim() === "Read more";

/**
 * Post HTML to markdown. `embeds` counts videos, charts and the like that became plain links;
 * `preview` is true when the feed held only the start of a paid post.
 */
function toMarkdown(html, postUrl) {
  let embeds = 0, preview = false;
  const embedLink = (label, href) => { embeds++; return `\n\n[${label}](<${href}>)\n\n`; };

  const td = new TurndownService({
    headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-", emDelimiter: "*",
    // Substack's own videos, tweets, gists and polls arrive as empty boxes: link to the post instead of losing them.
    blankReplacement: (_, node) => {
      if (node.getAttribute?.("data-component-name") && !isChrome(node)) return embedLink("See this part on Substack", postUrl);
      return node.isBlock ? "\n\n" : "";
    },
  });

  // Turndown leaves "<" alone, so a post that mentions <script> would become a real tag on the page.
  const escape = td.escape.bind(td);
  td.escape = (s) => escape(s).replace(/&(?=#?\w+;)/g, "&amp;").replace(/</g, "&lt;");

  td.remove(["script", "style", "form", "button", "svg"]);
  // Added rules run before turndown's own paragraph and link rules; td.remove() would run after them.
  td.addRule("chrome", { filter: isChrome, replacement: () => "" });
  // Images: keep the image, drop the click-to-enlarge link Substack wraps around it.
  td.addRule("image-link", {
    filter: (n) => n.nodeName === "A" && !!n.querySelector("img"),
    replacement: (content) => `\n\n${content.trim()}\n\n`,
  });
  td.addRule("read-more", {
    filter: (n) => isReadMore(n) && sameUrl(n.getAttribute("href") ?? "") === sameUrl(postUrl),
    replacement: () => { preview = true; return `[Continue reading on Substack](<${postUrl}>)`; },
  });
  td.addRule("figcaption", { filter: "figcaption", replacement: (c) => (c.trim() ? `\n\n*${c.trim()}*\n\n` : "") });
  td.addRule("iframe", {
    filter: "iframe",
    replacement: (_, n) => {
      const src = n.getAttribute("src");
      const video = src?.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/)?.[1];
      if (video) return embedLink("Watch the video on YouTube", `https://www.youtube.com/watch?v=${video}`);
      return src ? embedLink("Open the embedded content", src) : embedLink("See this part on Substack", postUrl);
    },
  });
  // Markdown has no way to write every table, so tables stay HTML. A blank line would end the HTML block.
  td.addRule("table", { filter: "table", replacement: (_, n) => `\n\n${n.outerHTML.replace(/\n\s*\n/g, "\n")}\n\n` });
  // Footnotes become [^1], which Astro links in both directions.
  td.addRule("footnote-ref", { filter: (n) => hasClass(n, "footnote-anchor"), replacement: (_, n) => `[^${n.textContent.trim()}]` });
  td.addRule("footnote-number", { filter: (n) => hasClass(n, "footnote-number"), replacement: () => "" });
  td.addRule("footnote", {
    filter: (n) => hasClass(n, "footnote") && !!n.querySelector(".footnote-number"),
    replacement: (content, n) =>
      `\n\n[^${n.querySelector(".footnote-number").textContent.trim()}]: ${content.trim().replace(/\n(?=[^\n])/g, "\n    ")}\n\n`,
  });

  const body = td.turndown(html).replace(/\n{3,}/g, "\n\n").trim();
  return { body, embeds, preview };
}

// The same HTML as plain prose, for titles and summaries: no markup, images, code or headings.
const prose = new TurndownService();
prose.escape = (s) => s;
prose.addRule("inline", { filter: ["a", "em", "i", "strong", "b", "code"], replacement: (c) => c });
prose.addRule("not-prose", {
  filter: (n) => isChrome(n) || isReadMore(n) || hasClass(n, "footnote") || hasClass(n, "footnote-anchor")
    || /^(IMG|FIGURE|PRE|TABLE|IFRAME|SCRIPT|STYLE|FORM|BUTTON|SVG|H[1-6])$/i.test(n.nodeName),
  replacement: () => "",
});

// Feed titles and subtitles are text with HTML entities in it (&#8217;), and may contain a literal "<".
const decode = (s) => prose.turndown(String(s ?? "").replace(/</g, "&lt;")).replace(/\s+/g, " ").trim();
const hasWords = (s) => /[\p{L}\p{N}]/u.test(s);
const firstParagraph = (html) => prose.turndown(html).split(/\n{2,}/).find(hasWords)?.replace(/\s+/g, " ").trim() ?? "";
const firstSentence = (s) => (s.match(/^.{20,200}?[.!?](\s|$)/)?.[0] ?? s.slice(0, 160)).trim();

/** One feed item as a post. Throws when it lacks what a post needs. */
export function toPost(item) {
  const url = String(item.link ?? "").trim();
  const slug = URL.canParse(url) ? new URL(url).pathname.split("/").filter(Boolean).pop() ?? "" : "";
  if (!/^[\w-]+$/.test(slug)) throw new Error(`cannot make a file name from the link "${url}"`);
  const date = new Date(item.pubDate);
  if (Number.isNaN(+date)) throw new Error(`cannot read the date "${item.pubDate}"`);
  const title = decode(item.title);
  if (!title) throw new Error("the post has no title");

  const html = String(item["content:encoded"] ?? "");
  // With no subtitle, Substack sends "..." or nothing.
  const subtitle = decode(item.description);
  const summary = hasWords(subtitle) ? subtitle : firstSentence(firstParagraph(html)) || title;
  return { url, slug, title, date: date.toISOString().slice(0, 10), teaser: firstSentence(summary), summary, ...toMarkdown(html, url) };
}

/** A file's top-level frontmatter entries, each kept as written (nested lines and comments included). */
export function readFields(md) {
  const fields = new Map();
  let key;
  for (const line of md.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/)?.[1].split(/\r?\n/) ?? []) {
    const start = line.match(/^([A-Za-z_][\w-]*):/)?.[1] ?? (line.startsWith("#") ? line : undefined);
    if (start) fields.set((key = start), line);
    else if (key) fields.set(key, `${fields.get(key)}\n${line}`);
  }
  return fields;
}

/** The plain value of a one-line field, without quotes or a trailing comment. */
export function fieldValue(fields, name) {
  const raw = fields.get(name)?.slice(name.length + 1).trim() ?? "";
  const m = raw.match(/^"([^"]*)"|^'([^']*)'|^(.*?)(?:\s+#.*)?$/);
  return m?.[1] ?? m?.[2] ?? m?.[3] ?? "";
}

/** The same post whether or not its address has a query, a hash or a trailing slash. */
export function sameUrl(url) {
  if (!URL.canParse(url)) return url;
  const { origin, pathname } = new URL(url);
  return origin + pathname.replace(/\/+$/, "");
}

/**
 * The markdown file for a post. Given the file's current text, only the fields that come from Substack
 * and the body change; everything decided on this site (draft, unlock, ...) stays as it is.
 */
export function render(post, current) {
  const fields = current === undefined
    ? new Map(["title", "date", "teaser", "summary"].map((k) => [k, ""])).set("draft", "draft: false")
    : readFields(current);
  const set = (k, v) => fields.set(k, `${k}: ${v}`);
  set("title", JSON.stringify(post.title));
  set("date", post.date);
  set("teaser", JSON.stringify(post.teaser));
  set("summary", JSON.stringify(post.summary));
  set("source", "substack");
  set("substack", JSON.stringify(post.url));
  return `---\n${[...fields.values()].join("\n")}\n---\n\n${post.body}\n`;
}

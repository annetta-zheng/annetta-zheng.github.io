# annetta-zheng.github.io

My site: blogs (longer posts) and fragments (short write-ups). Built with Astro, served by GitHub Pages from the `gh-pages` branch.

## Write

- A blog post is one file in `src/content/blogs/`. A fragment is one file in `src/content/fragments/`.
- Frontmatter is checked by `src/content.config.ts`. Copy an existing file to start a new one.
- `draft: true` keeps a post off the live site. Drafts show in `npm run dev` with a small "draft" tag.
- A fragment's card shows `cover` if it has one (put the image next to the file and give its relative path, e.g. `cover: ./cover.png`), otherwise its `stat` numbers, otherwise its summary.
- `unlock` in a blog post's frontmatter adds the paid source-data card. With `preparing: true` the card says the files are not on sale yet.
- When a page moves, add its old address to `redirects` in `astro.config.mjs`.
- Mermaid diagrams work in posts: use a fenced code block with the language `mermaid`.

## Posts from Substack

`npm run sync` adds new [Substack](https://annettazheng.substack.com) posts to `src/content/blogs/`. It never touches files that already exist. `npm run sync -- --dry-run` shows what would change.

- `source: substack` marks a file the script wrote. `npm run sync -- --force` refreshes those files from Substack: title, date, teaser, summary and body are replaced; `draft`, `unlock` and other fields are kept.
- `substack: <url>` links a post to its copy on Substack. Add it by hand to a post written here that is also on Substack: the post gets a "Discuss on Substack" link, and sync will not add a second copy or rewrite it.
- Videos, charts and other embeds become links. For a paid post the feed holds only the preview, and sync says so. Read a new post through before deploying.

## Run

```
npm install
npm run dev               # http://localhost:4321, drafts included
npm run preview:drafts    # a production build with drafts, served locally
npm run build             # the live site, drafts left out, into dist/
npm run deploy            # build and push dist/ to the gh-pages branch
npm run sync              # add new posts from Substack
npm test                  # tests for the Substack sync
```

## Layout

```
src/content/blogs/        one markdown file per post
src/content/fragments/    one markdown file per fragment
src/pages/                home (the axis), blogs, fragments (the field), about, post and fragment pages
src/components/           header, footer, fragment cover
src/lib/content.ts        drafts, sorting, date formats, the field layout
src/styles/global.css     all styles
scripts/                  the Substack sync and its tests
public/                   icons, robots.txt, .nojekyll
```

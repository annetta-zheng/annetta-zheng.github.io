# annetta-zheng.github.io

My site: blogs (longer posts) and fragments (short write-ups). Built with Astro, served by GitHub Pages from the `gh-pages` branch.

## Write

- A blog post is one file in `src/content/blogs/`. A fragment is one file in `src/content/fragments/`.
- Frontmatter is checked by `src/content.config.ts`. Copy an existing file to start a new one.
- `draft: true` keeps a post off the live site. Drafts show in `npm run dev` with a small "draft" tag.
- A fragment's card shows `cover` if it has one (put the image next to the file and give its relative path, e.g. `cover: ./cover.png`), otherwise its `stat` numbers, otherwise its summary.
- Mermaid diagrams work in posts: use a fenced code block with the language `mermaid`.

## Run

```
npm install
npm run dev               # http://localhost:4321, drafts included
npm run preview:drafts    # a production build with drafts, served locally
npm run build             # the live site, drafts left out, into dist/
npm run deploy            # build and push dist/ to the gh-pages branch
```

## Layout

```
src/content/blogs/        one markdown file per post
src/content/fragments/    one markdown file per fragment
src/pages/                home (the axis), blogs, fragments (the field), about, post and fragment pages
src/components/           header, footer, fragment cover
src/lib/content.ts        drafts, sorting, date formats, the field layout
src/styles/global.css     all styles
public/                   icons, robots.txt, .nojekyll
```

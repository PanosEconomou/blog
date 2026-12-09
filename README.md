# Symmetry Break-in

Physics and math, at blog.panos.wiki. Built with [Astro](https://astro.build) and
[outback](https://github.com/PanosEconomou/outback) (a git submodule in `outback/`), which does
the Markdown, the maths (MathJax, rendered at build time), the cursor and the keyboard.

## Writing a post

Add `posts/<name>.md`; it is published at `/<name>`.

```markdown
---
title: The ball on the ramp
subtitle: Why the first problem in mechanics is the logo   # optional
date: 2026-12-02
cover: ./ramp.png        # optional; without it the post gets one of 15 generated covers
draft: true              # optional; drafts show in `npm run dev` only
---
```

Images go next to the post. Maths is `$…$` and `$$…$$`, including `\xymatrix`.
`**<u>Definition:</u>**`, `***Proof:***` and friends become statements, as in the Notebook.
The posts in `posts/` now are samples: replace them.

## Working on it

```sh
git submodule update --init      # once, after cloning
npm install
npm run dev                      # http://localhost:4321
```

To pick up a newer outback: `git submodule update --remote outback` and commit.
Colours, fonts and the tagline are in `src/site.mjs`; the brand's styles in `src/styles/blog.css`;
the generated covers come from `tools/covers.py` (writes `src/covers.mjs`).

## Deploying

Netlify: base directory empty, build command `npm run build`, publish `dist` (also in
`netlify.toml`). Point a `blog` CNAME at the Netlify site for blog.panos.wiki.

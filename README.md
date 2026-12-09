# Symmetry Break-in

Physics and math, at blog.panos.wiki. Built with [Astro](https://astro.build) and
[outback](https://github.com/PanosEconomou/outback) (a git submodule in `outback/`), which does
the Markdown, the maths (MathJax, rendered at build time), the cursor and the keyboard.

## Writing a post

A post is `posts/<name>.md`, or a folder `posts/<name>/index.md` with its images beside it.
Either way it is published at `/<name>`. The folder keeps a post's things together:

```
posts/
  ball-on-a-ramp/
    index.md          → /ball-on-a-ramp
    ramp.png          ![The ramp](ramp.png)
  hats.md             → /hats
```

```markdown
---
title: The ball on the ramp
subtitle: Why the first problem in mechanics is the logo   # optional
date: 2026-12-02
cover: ramp.png          # optional, relative to the post
draft: true              # optional; drafts show in `npm run dev` only
---
```

The cover is `cover:` if given, otherwise the first image in the post (which then is not repeated
above the post), otherwise one of 15 generated covers. `cover: generated` asks for a generated
one even when the post has images. The cover is also the post's link preview (unless it is an SVG).

Maths is `$…$` and `$$…$$`, including `\xymatrix`.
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

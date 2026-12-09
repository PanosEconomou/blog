// All published posts, newest first, with their URL and cover.
import { getCollection } from 'astro:content';
import path from 'node:path';
import { summarize } from '#outback/summary';

// a post's cover: `cover:` in its front matter, else the first image in the post, else one of the
// generated ones (the same one every build). `cover: generated` asks for a generated one anyway.
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };
const external = (u) => /^([a-z]+:|\/\/|\/)/i.test(u);
// where an image next to the post is served (outback copies posts/** to /_media, keeping the path)
const media = (p, u) => external(u) ? u
  : '/_media/' + path.posix.join(path.posix.relative('posts', path.posix.dirname(p.filePath)), decodeURI(u)).split('/').map(encodeURIComponent).join('/');
// the first image in the body, Markdown or <img>, ignoring code and comments
function firstImage(body = '') {
  const text = body.replace(/^(```|~~~)[\s\S]*?^\1/gm, '').replace(/<!--[\s\S]*?-->/g, '');
  const md = /!\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+["'(][^)]*)?\)/.exec(text);
  const html = /<img\b[^>]*?\bsrc=["']([^"']+)["']/i.exec(text);
  return [md, html].filter(Boolean).sort((a, b) => a.index - b.index)[0]?.[1];
}
function coverOf(p) {
  const own = p.data.cover;
  if (own === 'generated') return { generated: hash(p.id) % 15 };
  if (own) return { src: media(p, own) };
  const first = firstImage(p.body);
  return first ? { src: media(p, first), fromBody: true } : { generated: hash(p.id) % 15 };
}

export async function getPosts() {
  const posts = await getCollection('posts', (p) => !p.data.draft || import.meta.env.DEV);
  return posts
    .map((p) => ({
      ...p,
      url: '/' + p.id,
      cover: coverOf(p),
      description: p.data.subtitle || summarize(p.body || ''),
    }))
    .sort((a, b) => b.data.date - a.data.date);
}

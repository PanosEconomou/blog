// All published posts, newest first, with their URL and cover.
import { getCollection } from 'astro:content';
import path from 'node:path';
import { summarize } from '#outback/summary';

// a post without its own cover gets one of the generated ones, the same one every build
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };

export async function getPosts() {
  const posts = await getCollection('posts', (p) => !p.data.draft || import.meta.env.DEV);
  return posts
    .map((p) => ({
      ...p,
      url: '/' + p.id,
      cover: p.data.cover
        ? { src: '/_media/' + path.posix.join(path.posix.relative('posts', path.posix.dirname(p.filePath)), p.data.cover) }
        : { generated: hash(p.id) % 15 },
      description: p.data.subtitle || summarize(p.body || ''),
    }))
    .sort((a, b) => b.data.date - a.data.date);
}

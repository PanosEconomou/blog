// The feed: every post, newest first.
import { getPosts } from '../posts.mjs';
import { site } from '../site.mjs';

const esc = (s = '') => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export async function GET() {
  const posts = await getPosts();
  const items = posts.map((p) => `  <item>
    <title>${esc(p.data.title)}</title>
    <link>${new URL(p.url, site.url).href}</link>
    <guid>${new URL(p.url, site.url).href}</guid>
    <pubDate>${p.data.date.toUTCString()}</pubDate>
    <description>${esc(p.description)}</description>
  </item>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>${esc(site.name)}</title>
  <link>${site.url}</link>
  <description>${esc(site.tagline)}</description>
${items}
</channel></rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

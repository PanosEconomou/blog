// Site-wide settings for the blog.
// a post's names for page transitions: its cover and title glide from a list into the post, and back
export const vtName = (id, part) => `${part}-${String(id).replace(/[^a-zA-Z0-9_-]/g, '-')}`;

export const site = {
  name: 'Symmetry Break-in',
  url: 'https://blog.panos.wiki',
  author: 'Pano',
  tagline: 'Freshly baked, fun physics and math facts!',
  notes: 'https://notes.panos.wiki',
  // the brand's colours as [light, dark]; outback's tokens get the same names everywhere
  palette: {
    bg: ['#f4efe4', '#1b1f17'], card: ['#f4efe4', '#20251c'], wash: ['#eae2d2', '#262c21'],
    line: ['#d9d0be', '#363d2e'], 'line-strong': ['#b3a993', '#59614c'],
    ink: ['#26301f', '#ebe5d6'], mute: ['#6b6658', '#a9a491'],
    accent: ['#5f6f45', '#a4b382'], 'on-accent': ['#f4efe4', '#1b1f17'],
    scrim: ['rgba(244,239,228,.82)', 'rgba(27,31,23,.82)'],
  },
  fonts: {
    display: '"Gloock", Georgia, serif',
    text: '"Spectral", Georgia, serif',
    mono: '"Roboto Mono Variable", "Roboto Mono", ui-monospace, monospace',
  },
  measure: { text: '41rem', wide: '880px' },
  // the drop of water on glass everywhere (outback's client/sessile.js), with the numbers tuned for it
  cursor: { wobble: 0.75, drag: 0.55, speed: 2, liquid: { fluid: 'everywhere', range: 90 } },
  icon: { svg: '/favicon.svg', png: '/apple-touch-icon.png' },
  preview: { image: '/og.png', siteName: 'Symmetry Break-in' },
  math: { font: 'stix2', macros: { R: '\\mathbb{R}', C: '\\mathbb{C}', Z: '\\mathbb{Z}' } },
};

// typographer's quotes for text that doesn't go through Markdown (titles, subtitles): ' and " curl
// toward the word they belong to, and an apostrophe inside a word is always a closing one
export const smart = (s = '') => s
  .replace(/(\w)'(\w)/g, '$1’$2')
  .replace(/(^|[\s([{“-])'/g, '$1‘').replace(/'/g, '’')
  .replace(/(^|[\s([{‘-])"/g, '$1“').replace(/"/g, '”');

// short dates in the brand's byline style: DEC 5, with the year when it isn't this year
export function byline(date, { year = false } = {}) {
  const d = new Date(date), now = new Date();
  const m = d.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }).toUpperCase();
  const showYear = year || d.getUTCFullYear() !== now.getUTCFullYear();
  return `${m} ${d.getUTCDate()}${showYear ? ', ' + d.getUTCFullYear() : ''}`;
}

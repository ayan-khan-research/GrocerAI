// Downloads real product photos into public/images/products.  Run on a computer with internet:  npm run photos
// Source priority: Unsplash > Pexels > Pixabay (first one with a key in server/.env) > Wikipedia (no key; inconsistent).
// Your own <slug>.jpg files are never overwritten.  Options: --force (re-download all), --only=<slug>
// Want to hand-pick the best photo for each product?  Run:  npm run photos:pick
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { products } from '../data/seedProducts.js';
import { photoTitles } from '../data/photoTitles.js';
import { photoQueries } from '../data/photoQueries.js';
import { PhotoFatal, SOURCES, baseFor, searchPhotos, bestCandidate, FOOD_CATEGORIES } from '../lib/photoSources.js';

const WIKI = process.env.WIKI_BASE || 'https://en.wikipedia.org';
const dir = process.env.PHOTO_DIR || path.join(path.dirname(fileURLToPath(import.meta.url)), '../../public/images/products');
const force = process.argv.includes('--force'), only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
const headers = { 'user-agent': 'GrocerAI-college-project/0.1 (educational)', accept: 'application/json' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const EXTS = ['jpg', 'jpeg', 'png', 'webp'];
const files = (slug) => EXTS.map((e) => path.join(dir, `${slug}.${e}`)).filter((f) => fs.existsSync(f));
const ENV_NAME = { unsplash: 'UNSPLASH_ACCESS_KEY', pexels: 'PEXELS_API_KEY', pixabay: 'PIXABAY_API_KEY' };
const clean = (name) => { const k = (process.env[name] || '').trim(); if (k && (k.length < 20 || /\s/.test(k))) { console.log(`Ignoring invalid ${name} ("${k.slice(0, 6)}" is too short to be a key).`); return ''; } return k; };

const keys = Object.fromEntries(SOURCES.map((s) => [s, clean(ENV_NAME[s])]));
const mode = SOURCES.find((s) => keys[s]) || 'wikipedia';

fs.mkdirSync(dir, { recursive: true });
const creditsFile = path.join(dir, 'CREDITS.json');
const credits = fs.existsSync(creditsFile) ? JSON.parse(fs.readFileSync(creditsFile, 'utf8')) : {};
const sourceOf = (c) => c?.source || (c?.page?.includes('wikipedia') ? 'wikipedia' : null);
console.log(mode === 'wikipedia' ? 'No Unsplash/Pexels/Pixabay key set: using Wikipedia (inconsistent quality). Run `npm run setup` to add a free key.' : `Using ${mode} (real photos).`);

async function viaWikipedia(p) {
  const title = photoTitles[p.slug] || p.name;
  const res = await fetch(`${WIKI}/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`, { headers });
  if (!res.ok) throw new Error(`page "${title}" -> HTTP ${res.status}`);
  const j = await res.json(); const src = j.thumbnail?.source || j.originalimage?.source; if (!src) throw new Error(`page "${title}" has no image`);
  return { url: src.replace(/\/(\d+)px-/, '/800px-'), fallbackUrl: src, credit: { source: 'wikipedia', page: j.content_urls?.desktop?.page || `${WIKI}/wiki/${title}`, note: 'Wikimedia Commons / Wikipedia; see the page for author and licence.' } };
}
async function viaApi(p) {
  const q = photoQueries[p.slug] || p.name;
  const cands = await searchPhotos(mode, { key: keys[mode], q, category: FOOD_CATEGORIES.has(p.category) ? 'food' : undefined, base: baseFor(mode), count: 12 });
  if (!cands.length) throw new Error(`no photos for "${q}"`);
  const best = bestCandidate(cands, q); if (!best.url) throw new Error('photo has no downloadable size');
  return { url: best.url, credit: best.credit };
}

let ok = 0, skipped = 0; const failed = [];
try {
  for (const p of products) {
    if (only && p.slug !== only) continue;
    const have = files(p.slug), src = sourceOf(credits[p.slug]);
    const good = src && src !== 'wikipedia'; // a real-photo-API photo is kept; old Wikipedia photos get replaced
    if (have.length && !force && (!credits[p.slug] /* user's own photo */ || good || mode === 'wikipedia')) { skipped++; continue; }
    try {
      const { url, fallbackUrl, credit } = mode === 'wikipedia' ? await viaWikipedia(p) : await viaApi(p);
      let img = await fetch(url, { headers }); if (!img.ok && fallbackUrl) img = await fetch(fallbackUrl, { headers });
      if (!img.ok) throw new Error(`image download -> HTTP ${img.status}`);
      const type = img.headers.get('content-type') || '', ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg';
      have.forEach((f) => fs.rmSync(f)); // replace any older photo of this product
      fs.writeFileSync(path.join(dir, `${p.slug}.${ext}`), Buffer.from(await img.arrayBuffer()));
      credits[p.slug] = { ...credit, image: url }; ok++; console.log(`✓ ${p.slug}`);
    } catch (e) { if (e instanceof PhotoFatal) throw e; failed.push(p.slug); console.log(`✗ ${p.slug}: ${e.message}`); }
    await sleep(Number(process.env.PHOTO_DELAY_MS ?? 300));
  }
} catch (e) { if (!(e instanceof PhotoFatal)) throw e; console.log(`\n⛔ ${e.message}`); }
fs.writeFileSync(creditsFile, JSON.stringify(credits, null, 2));
console.log(`\nDone: ${ok} downloaded, ${skipped} kept, ${failed.length} failed.${failed.length ? '\nFailed items keep their placeholder (or save your own <slug>.jpg): ' + failed.join(', ') : ''}\nTip: not happy with some photos? Run  npm run photos:pick  to choose the best photo for each product yourself.`);

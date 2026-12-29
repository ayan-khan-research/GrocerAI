// Generates a clean illustration for every product (used until real photos are downloaded with `npm run photos`).
// Each product is drawn as what it is: produce as the fruit/vegetable itself, dal and atta in pouches, ghee and pickles in jars,
// oils in bottles, tea in boxes, and so on, with a readable label on packaged goods.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { products, categories } from '../data/seedProducts.js';
import { artFor } from '../data/productArt.js';
import { renderProductSvg } from '../lib/illustrate.js';

const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../public/images/products');
fs.mkdirSync(out, { recursive: true });
const color = Object.fromEntries(categories.map((c) => [c.slug, c.color]));

for (const p of products) {
  fs.writeFileSync(path.join(out, `${p.slug}.svg`), renderProductSvg(artFor(p), color[p.category] || '#64748b', p.name));
}
fs.writeFileSync(path.join(out, '_fallback.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-label="Image coming soon"><rect width="400" height="300" fill="#f3efe6"/><circle cx="200" cy="130" r="46" fill="#e4dccb"/><path d="M178 132 l16 16 l30 -34" stroke="#b9ad92" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="200" y="218" font-size="18" font-weight="600" fill="#9a8f78" text-anchor="middle" font-family="Poppins,Segoe UI,Arial,sans-serif">Image coming soon</text></svg>`);
console.log(`Generated ${products.length} product illustrations + fallback in ${out}`);

// Decides how each product is drawn by lib/illustrate.js (what it is, its colours, what is shown inside the pack).
// Rules are checked top to bottom against the product slug; the first match wins. Anything unmatched falls back to a
// category default, so every product always gets a sensible picture.
const BRAND = {
  RasoiRoyale: '#b4232c', KisanKhet: '#2f7d3b', MasalaMandi: '#c2410c', KesariFarms: '#b7791f', DakshinDelights: '#0f766e', GujaratiGhar: '#a21caf',
  MaharajaMills: '#7c4a1d', RoyalHarvest: '#7a3b12', PindiPickles: '#9a3412', FlavourFiesta: '#be123c', CrunchCo: '#c2410c', MithaiGhar: '#be185d',
  BakeWell: '#a16207', NutriNook: '#4d7c0f', LeafTea: '#15803d', ChaiBagan: '#9a3412', PoojaPure: '#b45309', NeemNaturals: '#3f7d3a',
  DailyDairy: '#1d6fb8', HenHouse: '#a16207', QuickBowl: '#c2410c', GlowLeaf: '#be185d', FreshSmile: '#0e7490', SparkHome: '#1d6fb8', ShubhHome: '#b45309',
  CocoaCraft: '#4a2c1d', PressedJoy: '#ea580c', GreenAcre: '#2f7d3b', LeafyLane: '#2f7d3b', SunGrove: '#c2410c', OrchardFresh: '#b91c1c', GaonFresh: '#2f7d3b',
};
const PALETTE = ['#b4232c', '#2f7d3b', '#c2410c', '#1d6fb8', '#7c3aed', '#be185d', '#0f766e', '#a16207'];
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const brandColor = (b) => BRAND[b] || PALETTE[hash(b) % PALETTE.length];

// ---- fresh produce: slug regex -> drawing
const PRODUCE = [
  [/royal-gala-apples/, { type: 'round', fill: '#d62f3a', stem: 1, leaf: 1, dimple: 1, count: 2, r: 58 }],
  [/robusta-bananas/, { type: 'banana' }],
  [/alphonso-mangoes/, { type: 'round', fill: '#f2b227', r: 58, ry: 46, leaf: 1, stem: 1, blush: 1, count: 2 }],
  [/seedless-green-grapes/, { type: 'grapes', fill: '#9fcf4f' }],
  [/nagpur-oranges/, { type: 'round', fill: '#f58a1f', dots: 1, count: 3, r: 52 }],
  [/^pomegranate/, { type: 'round', fill: '#b3202f', crown: 1, count: 2, r: 56 }],
  [/papaya/, { type: 'long', fill: '#e0a23a', len: 175, th: 82, tip: 0.5, ang: -14 }],
  [/guava/, { type: 'round', fill: '#a8d36a', count: 3, r: 46, ry: 42, dots: 1 }],
  [/watermelon/, { type: 'watermelon' }],
  [/chikoo/, { type: 'round', fill: '#a9763f', count: 3, r: 44, ry: 38, dots: 1 }],
  [/^pears/, { type: 'pear', fill: '#c2d94a', count: 2 }],
  [/^kiwi/, { type: 'kiwi' }],
  [/^pineapple/, { type: 'pineapple' }],
  [/^lemon-nimbu/, { type: 'lemon' }],
  [/fresh-tomatoes/, { type: 'round', fill: '#e5402e', calyx: 1, count: 3, r: 50, ry: 44 }],
  [/^onions/, { type: 'onion', fill: '#b4467a', count: 3 }],
  [/^potatoes/, { type: 'blob', fill: '#c9a06a', eyes: 1, count: 3, w: 72, h: 46 }],
  [/baby-spinach/, { type: 'leafy', fill: '#2f8f3a', n: 8 }],
  [/^broccoli/, { type: 'floret', fill: '#3d8a35', buds: 1, stem: '#9bc46a' }],
  [/^carrots/, { type: 'long', fill: '#f07c1f', th: 32, len: 150, tip: 0.12, ridges: 1, leaves: 1, count: 2 }],
  [/green-capsicum/, { type: 'capsicum', fill: '#3da33a', count: 2 }],
  [/spring-onions/, { type: 'leafy', fill: '#58b04a', n: 9 }],
  [/cauliflower/, { type: 'floret', fill: '#f4f1e6', leaves: 1, buds: 1, stem: '#eae5cf' }],
  [/^cabbage/, { type: 'cabbage', fill: '#7ec152' }],
  [/brinjal/, { type: 'long', fill: '#5a2d82', th: 46, len: 135, tip: 0.55, cap: 1, count: 2 }],
  [/lady-finger/, { type: 'long', fill: '#5da03a', th: 16, len: 130, tip: 0.2, ridges: 1, count: 3 }],
  [/green-peas/, { type: 'peas' }],
  [/cucumber/, { type: 'long', fill: '#3f9a44', th: 36, len: 150, tip: 0.85, bumps: 1, count: 2 }],
  [/bottle-gourd/, { type: 'gourd', fill: '#a8d28a' }],
  [/bitter-gourd/, { type: 'long', fill: '#4b8f3a', th: 36, len: 145, tip: 0.2, bumps: 1, count: 2 }],
  [/green-beans/, { type: 'long', fill: '#58a83e', th: 13, len: 160, tip: 0.3, count: 3 }],
  [/ginger-adrak/, { type: 'blob', fill: '#cfa66a', knobs: 1, w: 76, h: 36 }],
  [/garlic-lehsun/, { type: 'garlic' }],
  [/green-chillies/, { type: 'chilli', fill: '#3f9b2e' }],
  [/coriander-leaves/, { type: 'leafy', fill: '#46a24a', n: 10 }],
  [/mint-leaves/, { type: 'leafy', fill: '#2e8b4a', n: 8 }],
  [/fenugreek-leaves/, { type: 'leafy', fill: '#4aa04a', n: 9 }],
  [/curry-leaves/, { type: 'leafy', fill: '#2f7d3a', n: 10 }],
  [/sweet-potato/, { type: 'blob', fill: '#9d4a5a', w: 80, h: 34, count: 2 }],
  [/beetroot/, { type: 'round', fill: '#8e1f4b', tops: 1, count: 3, r: 46, ry: 42 }],
  [/radish/, { type: 'long', fill: '#f4f0e8', th: 34, len: 150, tip: 0.12, leaves: 1, count: 2 }],
  [/drumstick/, { type: 'long', fill: '#7aa23f', th: 11, len: 195, tip: 0.5, count: 3, ang: -22 }],
  [/mushroom/, { type: 'mushroom' }],
  [/sweet-corn/, { type: 'corn' }],
];

// ---- colours of what is inside a pack
const CONTENT = [
  [/moong-dal-yellow/, '#e8c547'], [/moong-whole|sabut-moong/, '#5e8f3a'], [/chana-dal/, '#d9a441'], [/urad-dal-split/, '#efe6c6'], [/urad-dal-whole/, '#2b2623'],
  [/masoor/, '#d9732b'], [/rajma/, '#8b2d2d'], [/kabuli/, '#d8b98a'], [/kala-chana/, '#4a3426'], [/lobia/, '#e7dcc0'], [/dried-green-peas/, '#8fb856'], [/soya/, '#b78a4a'], [/toor/, '#e0b040'],
  [/sona-masoori|basmati|idli-rice/, '#f6f1e3'], [/brown-rice/, '#a07a4a'], [/poha/, '#ecd48a'], [/besan/, '#e8c25a'], [/maida/, '#f4efe2'], [/suji/, '#ecd9a0'], [/rice-flour/, '#f7f4ec'], [/ragi/, '#7b4a35'], [/jowar/, '#d9b98a'], [/bajra/, '#9a8f7a'],
  [/multigrain/, '#c9a46a'], [/whole-wheat|atta/, '#d9b778'], [/corn-flour/, '#f6e7a0'], [/sabudana/, '#faf6ea'], [/seviyan|vermicelli/, '#e8cf95'], [/idli-rava/, '#e9d7a8'], [/dalia/, '#d9b77c'],
  [/red-chilli-powder|dried-red/, '#c4281c'], [/kashmiri/, '#d7261e'], [/coriander-powder/, '#a8a03a'], [/cumin|jeera/, '#8a6a3a'], [/mustard-seeds/, '#3a2a1e'], [/black-pepper/, '#2b2623'], [/cardamom/, '#7ba14a'], [/cloves/, '#5a3a22'],
  [/cinnamon/, '#9a5a2c'], [/bay-leaves/, '#7a8a3a'], [/fennel/, '#a8b36a'], [/fenugreek-seeds/, '#c9a24a'], [/carom/, '#b79a62'], [/asafoetida/, '#d6a323'], [/chaat-masala/, '#c27a3a'], [/chole-masala|rajma-masala|kitchen-king|pav-bhaji|sambar|biryani/, '#b5502a'],
  [/kasuri/, '#9aa04a'], [/amchur/, '#cfa24a'], [/black-salt/, '#6b4a5a'], [/rock-salt/, '#f0d9d0'], [/saffron/, '#e0541c'], [/tamarind/, '#5a3722'], [/turmeric/, '#e6a817'], [/garam-masala/, '#8a3a1c'],
  [/almond/, '#b98a55'], [/cashew/, '#e8cf9a'], [/raisin/, '#6b3f1d'], [/pistachio/, '#9db85a'], [/walnut/, '#b88a58'], [/dates/, '#5a2f17'], [/figs/, '#6b3a4a'], [/peanut/, '#d9b07a'], [/makhana/, '#f7f3ea'], [/coconut/, '#f3efe6'], [/mixed-dry/, '#c9955a'], [/flax/, '#6b3a1a'],
  [/aloo-bhujia|bhujia/, '#e7b94a'], [/sev/, '#e9bb4a'], [/mixture/, '#d9a23a'], [/khakhra/, '#d9b878'], [/banana-chips/, '#f2d35a'], [/murukku/, '#d99a3a'], [/moong-dal-namkeen/, '#e5c25a'], [/chikki/, '#b8742a'], [/jaggery/, '#9a5a1c'],
  [/chips/, '#f2d35a'], [/chana$|roasted-chana/, '#c28a3a'], [/noodle/, '#f0cf6a'], [/penne|pasta/, '#efd278'], [/oats/, '#e8dcc0'], [/corn-flakes/, '#f0b84a'], [/tea/, '#4a2a18'], [/laundry/, '#8ec5f0'], [/camphor/, '#f4f4f4'], [/coffee/, '#4a2c1d'], [/jaggery/, '#9a5a1c'],
  [/idli-mix|dosa-mix|upma|dhokla|poha-masala|khichdi|chilla|vada|gulab-jamun-mix/, '#e9cf8a'],
];
const contentFor = (slug) => (CONTENT.find(([r]) => r.test(slug)) || [null, null])[1];

const FLUID = { // bottle / carton liquid or jar contents
  'sunflower-oil': '#f2c200', 'mustard-oil': '#c8a000', 'groundnut-oil': '#e3a21a', 'coconut-oil': '#e8e2c8', 'sesame-oil': '#c4861a', 'rice-bran-oil': '#e6b422', 'olive-oil': '#8a9a2a',
  'cow-ghee': '#f0c22e', 'soy-sauce': '#3a2214', 'ketchup': '#d6281c', 'rose-sharbat': '#d63a5a', 'orange-juice': '#f08a1d', 'cola': '#b01624', 'coconut-water': '#2f9e63',
  'aam-panna': '#a8c850', 'jaljeera': '#5a8f3a', 'mango-pickle': '#d9791a', 'mixed-vegetable-pickle': '#c8841c', 'lemon-pickle': '#d4a017', 'green-chilli-pickle': '#6b8e23', 'garlic-pickle': '#c47a2c',
  'green-chutney': '#4a9a3a', 'schezwan': '#b3261e', 'mayonnaise': '#f7f0d8', 'peanut-butter': '#c58a4a', 'instant-coffee': '#4a2c1d',
};
const fluidFor = (slug) => { const k = Object.keys(FLUID).find((k) => slug.includes(k)); return k ? FLUID[k] : null; };

const shortName = (n) => n.replace(/\s*\(.*?\)/g, '').replace(/\s+\d[\d.]*\s*(kg|g|ml|l|pc)\b/gi, '').replace(/\s+/g, ' ').trim();
const altName = (n) => { const m = n.match(/\(([^)]+)\)/); return m && !/^\d|pack|pc\b/i.test(m[1]) ? m[1] : ''; };
const sizeLabel = (p) => p.unit === 'g' ? (p.packSize >= 1000 ? `${p.packSize / 1000} kg` : `${p.packSize} g`) : p.unit === 'ml' ? (p.packSize >= 1000 ? `${p.packSize / 1000} L` : `${p.packSize} ml`) : `${p.packSize} pc`;

// kind rules for packaged goods: [slug regex, partial spec]
const PACKAGED = [
  [/toned-milk|full-cream-milk/, { kind: 'carton', body: '#2b7fd6', art: 'milk' }], [/lassi/, { kind: 'carton', body: '#d6457a' }], [/chaas/, { kind: 'carton', body: '#3a9e6a' }], [/fresh-cream/, { kind: 'carton', body: '#c9a55a' }],
  [/set-curd/, { kind: 'tub', body: '#2b7fd6', lid: '#fff' }], [/fresh-paneer/, { kind: 'packet', body: '#d9a62b', art: 'paneer' }], [/salted-butter/, { kind: 'box', body: '#e0a91c', art: 'butter', tall: 0 }],
  [/farm-eggs/, { kind: 'tray' }], [/cheese-slices/, { kind: 'packet', body: '#e08a1c', art: 'cheese' }],
  [/peanut-butter/, { kind: 'jar', lid: '#c0392b' }], [/ghee/, { kind: 'jar', lid: '#d4a017' }], [/chutney|mayonnaise|pickle/, { kind: 'jar', lid: '#b3261e', bits: 1 }],
  [/instant-coffee/, { kind: 'jar', lid: '#111827' }], [/saffron/, { kind: 'jar', lid: '#d4a017', small: 1 }],
  [/oil|sauce|ketchup|sharbat|orange-juice/, { kind: 'bottle' }], [/cola/, { kind: 'can', body: '#b01624' }], [/coconut-water|aam-panna|jaljeera/, { kind: 'carton' }],
  [/oats|corn-flakes/, { kind: 'box', tall: 1 }], [/biscuit|rusk|khari|digestive/, { kind: 'box', art: 'biscuits' }], [/green-tea|assam-tea|masala-chai/, { kind: 'box' }],
  [/dark-chocolate|protein-bar/, { kind: 'bar' }], [/idli-mix|dosa-mix|upma|dhokla|gulab-jamun-mix|khichdi|chilla|vada|penne/, { kind: 'box', tall: 1 }],
  [/sandwich-bread|brown-bread/, { kind: 'bread' }], [/ladi-pav/, { kind: 'buns', count: 6 }], [/burger-buns/, { kind: 'buns', count: 4, seeds: 1 }],
  [/lotion|shampoo|handwash|hand-wash|dishwash/, { kind: 'pump' }], [/toothpaste|face-wash/, { kind: 'tube' }], [/soap/, { kind: 'soaps' }], [/hair-oil/, { kind: 'bottle', slim: 1 }], [/floor-cleaner/, { kind: 'bottle', tall: 1 }],
  [/laundry/, { kind: 'box', wideBox: 1 }], [/garbage/, { kind: 'bags' }], [/tissue/, { kind: 'roll' }], [/agarbatti|incense/, { kind: 'incense' }], [/matches/, { kind: 'matchbox' }], [/camphor/, { kind: 'box' }],
  [/gulab-jamun-tin|rasgulla|ladoo|kaju-katli|soan-papdi/, { kind: 'tin' }],
  [/parotta|chapati|papad|khakhra/, { kind: 'packet', art: 'discs' }],
  [/chips|peanuts|makhana|chana|noodles|bhujia|namkeen|sev|mixture|khakhra|banana-chips|murukku|chikki|papad|jaggery|parotta|chapati|wicks/, { kind: 'packet' }],
];
const CATEGORY_KIND = { staples: 'pouch', pulses: 'pouch', 'rice-flours': 'pouch', spices: 'packet', 'oils-ghee': 'bottle', pickles: 'jar', 'namkeen-sweets': 'packet', 'dry-fruits': 'pouch', 'ready-mixes': 'box', bakery: 'packet', snacks: 'packet', beverages: 'box', dairy: 'carton', 'personal-care': 'pump', household: 'box' };
const WHOLE_SPICE = /cumin-seeds|mustard-seeds|black-pepper|cardamom|cloves|cinnamon|bay-leaves|fennel|fenugreek-seeds|carom|dried-red|saffron/;

export function artFor(p) {
  const slug = p.slug;
  if (p.category === 'fruits' || p.category === 'vegetables') { const hit = PRODUCE.find(([r]) => r.test(slug)); if (hit) return { produce: hit[1] }; }
  const base = { name: shortName(p.name), alt: altName(p.name), brand: p.brand, size: sizeLabel(p), body: brandColor(p.brand) };
  let spec = { ...base };
  const rule = PACKAGED.find(([r]) => r.test(slug));
  let kind = rule ? rule[1].kind : CATEGORY_KIND[p.category] || 'pouch';
  if (!rule && p.category === 'spices' && WHOLE_SPICE.test(slug)) kind = 'jar';
  if (!rule && p.category === 'spices' && /salt/.test(slug)) kind = 'pouch';
  if (!rule && p.category === 'staples') kind = /salt|sugar|rice|atta|dal/.test(slug) ? 'pouch' : 'box';
  Object.assign(spec, rule ? rule[1] : {}, { kind });
  const content = contentFor(slug), fluid = fluidFor(slug);
  spec.content = content; spec.fill = fluid || spec.fill; spec.wide = /5-kg|1-kg|500-g/.test(slug) && ['pouch'].includes(kind);
  if (kind === 'jar') { spec.fill = fluid || content || '#c8a45a'; spec.lid = spec.lid || '#b3261e'; spec.bits = null; if (WHOLE_SPICE.test(slug) && content) { spec.bits = content; } if (/pickle|chutney/.test(slug) && fluid) spec.bits = null; }
  if (kind === 'bottle') { spec.fill = fluid || '#4a90d9'; spec.cap = /oil|ghee/.test(slug) ? '#c0392b' : '#222'; if (/floor/.test(slug)) spec.fill = '#3b82c4'; if (/hair-oil/.test(slug)) spec.fill = '#d9c27a'; if (/soy/.test(slug)) { spec.slim = 1; spec.cap = '#111'; } }
  if (kind === 'pump') spec.fill = /dishwash/.test(slug) ? '#2f9e5f' : /lotion/.test(slug) ? '#e9a8c0' : /shampoo/.test(slug) ? '#6fb05a' : '#4aa6c8';
  if (kind === 'carton' && fluid) spec.body = fluid, spec.cap = '#fff';
  if (kind === 'box' && /tea|coffee/.test(slug) && !content) spec.content = '#4a2a18';
  if (kind === 'tin') { spec.sweets = /rasgulla/.test(slug) ? '#f6f1e3' : /jamun/.test(slug) ? '#6b2f1a' : /kaju/.test(slug) ? '#efe2c0' : /soan/.test(slug) ? '#f0d9a0' : /besan/.test(slug) ? '#e6b84a' : '#f09a28'; spec.body = brandColor(p.brand); }
  if (kind === 'pouch' || kind === 'packet') { if (!spec.content && !spec.art) spec.content = '#d9b778'; if (/oil|ghee/.test(slug)) spec.kind = 'bottle'; }
  if (/(^|-)salt/.test(slug) && !/black|rock/.test(slug)) spec.body = '#2a5db0';
  if (/^sugar/.test(slug)) { spec.body = '#5b6fb5'; spec.content = '#fbfbfb'; }
  if (typeof spec.art === 'string') spec.art = artFns[spec.art];
  if (spec.art) spec.content = null;
  return spec;
}
// small pictograms shown inside some packs
const artFns = {
  biscuits: (x, y) => [[-30, 3], [0, -2], [30, 3]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${y + dy}" r="13" fill="#e0b46a" stroke="#b98a3e" stroke-width="1"/>` + [[-4, -3], [3, -4], [0, 4], [-5, 3], [5, 2]].map(([a, b]) => `<circle cx="${x + dx + a}" cy="${y + dy + b}" r="1.3" fill="#9a6a28"/>`).join('')).join(''),
  discs: (x, y) => [[-26, 6], [0, 0], [26, 6]].map(([dx, dy], i) => `<ellipse cx="${x + dx}" cy="${y + dy}" rx="22" ry="11" fill="${i === 1 ? '#e9c27a' : '#dcae62'}" stroke="#b98a3e" stroke-width=".8"/><circle cx="${x + dx - 6}" cy="${y + dy - 2}" r="2" fill="#a8742a" opacity=".5"/>`).join(''),
  milk: (x, y) => `<path d="M${x - 8} ${y - 8} h16 l3 18 h-22 z" fill="#fff"/><path d="M${x - 8} ${y - 8} q8 -8 16 0" fill="#9ec9f5"/>`,
  paneer: (x, y) => [[-30, 0], [-6, 4], [18, 0]].map(([dx, dy]) => `<rect x="${x + dx - 10}" y="${y + dy - 10}" width="20" height="18" rx="3" fill="#fff8e5" stroke="#e6d6a8"/><rect x="${x + dx - 10}" y="${y + dy - 10}" width="20" height="5" fill="#fffdf2"/>`).join(''),
  butter: (x, y) => `<rect x="${x - 36}" y="${y - 14}" width="72" height="28" rx="4" fill="#fbe07a" stroke="#e1b93a"/><rect x="${x - 36}" y="${y - 14}" width="72" height="8" rx="3" fill="#fff1a8"/>`,
  cheese: (x, y) => `<path d="M${x - 34} ${y + 14} L${x + 34} ${y + 14} L${x + 34} ${y - 2} L${x - 34} ${y - 14} Z" fill="#ffd34d" stroke="#d9a91c"/><circle cx="${x - 12}" cy="${y + 4}" r="4" fill="#f0b81c"/><circle cx="${x + 14}" cy="${y + 2}" r="3" fill="#f0b81c"/>`,
};

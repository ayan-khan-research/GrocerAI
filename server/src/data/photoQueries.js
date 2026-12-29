import { products } from './seedProducts.js';

// Search phrases for the Pexels photo downloader. The FIRST word is also used to pick the most relevant result.
export const photoQueries = {
  'royal-gala-apples': 'apples red fresh', 'robusta-bananas': 'bananas bunch', 'alphonso-mangoes': 'mango fruit', 'seedless-green-grapes': 'green grapes', 'nagpur-oranges': 'oranges fruit', pomegranate: 'pomegranate fruit',
  'fresh-tomatoes': 'tomatoes fresh', onions: 'onions', potatoes: 'potatoes', 'baby-spinach': 'spinach leaves', broccoli: 'broccoli', carrots: 'carrots', 'green-capsicum': 'green bell pepper', 'spring-onions': 'spring onions',
  'toned-milk-1-l': 'milk glass bottle', 'fresh-paneer': 'paneer cheese cubes', 'set-curd': 'curd yogurt bowl', 'salted-butter': 'butter', 'farm-eggs-6': 'eggs', 'cheese-slices': 'cheese slices',
  'peanut-butter-crunchy': 'peanut butter jar', 'salted-potato-chips': 'potato chips', 'masala-peanuts': 'peanuts roasted', 'roasted-makhana-peri-peri': 'makhana fox nuts snack', 'dark-chocolate-70': 'dark chocolate', 'digestive-biscuits': 'biscuits cookies',
  'protein-bar-almond': 'protein bar', 'roasted-chana': 'roasted chickpeas', 'instant-noodles-4-pack': 'noodles', 'orange-juice-1-l': 'orange juice glass', 'green-tea-bags-25': 'green tea', 'assam-tea-500-g': 'black tea cup',
  'instant-coffee-100-g': 'coffee cup', 'cola-2-l': 'cola drink', 'coconut-water': 'coconut water', 'basmati-rice-5-kg': 'basmati rice', 'basmati-rice-1-kg': 'basmati rice bowl', 'whole-wheat-atta-5-kg': 'wheat flour',
  'toor-dal-1-kg': 'lentils dal', 'rolled-oats-1-kg': 'rolled oats', 'corn-flakes-475-g': 'corn flakes cereal', 'sunflower-oil-1-l': 'sunflower oil', 'iodised-salt-1-kg': 'salt', 'sugar-1-kg': 'sugar',
  'soy-sauce-200-ml': 'soy sauce', 'garam-masala-100-g': 'spices masala', 'turmeric-powder-200-g': 'turmeric powder', 'moisturising-body-lotion': 'body lotion', 'herbal-shampoo': 'shampoo bottle', 'toothpaste-150-g': 'toothpaste',
  'glycerin-soap-3-pack': 'soap bars', 'dishwash-liquid-750-ml': 'dishwashing liquid', 'floor-cleaner-1-l': 'floor cleaning', 'laundry-detergent-2-kg': 'laundry detergent', 'garbage-bags-30': 'garbage bags', 'kitchen-tissue-roll': 'paper towel roll',
};

// Products added later (the Indian catalogue extension) get a query derived from the name, with a few hand-tuned overrides.
const clean = (n) => n.replace(/\(.*?\)/g, '').replace(/\s+\d[\d.]*\s*(kg|g|ml|l|pc)\b/gi, '').replace(/\s+/g, ' ').trim();
const overrides = {
  'kiwi-3-pack': 'kiwi fruit', 'sweet-corn-2-pc': 'corn on the cob', pineapple: 'pineapple fruit', 'button-mushrooms': 'button mushrooms',
  'ladi-pav-6-pc': 'pav bread buns', 'burger-buns-4-pc': 'burger buns', 'safety-matches-10-pack': 'matchbox', 'camphor-kapoor-50-g': 'camphor',
  'idli-mix-500-g': 'idli', 'dosa-mix-500-g': 'dosa', 'upma-mix-200-g': 'upma', 'dhokla-mix-250-g': 'dhokla', 'poha-masala-mix-200-g': 'poha',
  'khichdi-mix-moong-500-g': 'khichdi', 'besan-chilla-mix-200-g': 'besan chilla', 'medu-vada-mix-200-g': 'medu vada', 'gulab-jamun-mix-200-g': 'gulab jamun',
  'aam-panna-drink-200-ml': 'aam panna raw mango drink', 'jaljeera-drink-200-ml': 'jaljeera drink', 'rose-sharbat-750-ml': 'rose sharbat',
  'sweet-lassi-200-ml': 'lassi glass', 'masala-chaas-200-ml': 'chaas buttermilk', 'fresh-cream-200-ml': 'fresh cream',
  'saffron-kesar-1-g': 'saffron threads', 'asafoetida-hing-50-g': 'asafoetida hing', 'urad-papad-200-g': 'papad', 'masala-papad-200-g': 'masala papad',
  'frozen-malabar-parotta-5-pc': 'malabar parotta', 'ready-chapati-10-pc': 'chapati roti', 'methi-khakhra-200-g': 'khakhra',
  'murukku-south-indian-snack-200-g': 'murukku', 'navratan-mixture-400-g': 'indian mixture namkeen', 'plain-sev-200-g': 'sev namkeen',
  'sabudana-sago-500-g': 'sabudana sago pearls', 'poha-thick-flattened-rice-500-g': 'poha flattened rice', 'incense-sticks-agarbatti-100': 'incense sticks agarbatti',
};
for (const p of products) photoQueries[p.slug] ||= overrides[p.slug] || clean(p.name);

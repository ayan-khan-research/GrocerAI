// Indian-grocery extension of the seed catalogue (same tuple format as seedProducts.js `rows`).
// Brands are fictional. Hindi / Hinglish names live in `tags` (jeera, haldi, ...), so search and the copilot find them.
// Nutrition (per 100 g/ml) is only filled in where the value is well known; everything else stays null (never inferred).
export const extraCategories = [
  { slug: 'pulses', name: 'Dals & Pulses', emoji: '🫘', color: '#d97706' },
  { slug: 'rice-flours', name: 'Rice, Atta & Flours', emoji: '🌾', color: '#a16207' },
  { slug: 'spices', name: 'Masalas & Spices', emoji: '🌶️', color: '#dc2626' },
  { slug: 'oils-ghee', name: 'Ghee & Oils', emoji: '🫙', color: '#ca8a04' },
  { slug: 'pickles', name: 'Pickles, Papad & Sauces', emoji: '🥒', color: '#65a30d' },
  { slug: 'namkeen-sweets', name: 'Namkeen & Mithai', emoji: '🍬', color: '#db2777' },
  { slug: 'dry-fruits', name: 'Dry Fruits & Nuts', emoji: '🥜', color: '#92400e' },
  { slug: 'ready-mixes', name: 'Ready Mixes & Breakfast', emoji: '🍛', color: '#ea580c' },
  { slug: 'bakery', name: 'Bread & Bakery', emoji: '🍞', color: '#c2410c' },
];

const V = ['vegetarian'], VG = ['vegetarian', 'vegan'], VGF = ['vegetarian', 'vegan', 'gluten-free'];
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
// o: { diet, allergens, stock, rating, count, nut, ingr, shelf, mins }
const row = (name, cat, brand, mrp, disc, unit, pack, tags, emoji, o = {}) => {
  const h = hash(name);
  return [name, cat, brand, mrp, disc, unit, pack, o.diet || VGF, o.allergens || [], tags,
    o.stock ?? 30 + (h % 140), o.rating ?? Number((3.9 + (h % 8) / 10).toFixed(1)), o.count ?? 40 + (h % 700), emoji,
    o.nut || null, o.ingr || null, o.shelf ?? 180, o.mins ?? 20];
};
const N = (cal, protein, sugar, fat) => ({ cal, protein, sugar, fat });
const FR = { shelf: 6, mins: 15 }; // fresh produce defaults

export const extraRows = [
  // ---- more fruits
  row('Papaya (Papita)', 'fruits', 'SunGrove', 70, 0, 'g', 1000, ['fresh', 'fruit', 'papita'], '🍈', { ...FR, nut: N(43, 0.5, 8, 0.3), shelf: 5 }),
  row('Guava (Amrood)', 'fruits', 'OrchardFresh', 80, 5, 'g', 500, ['fresh', 'fruit', 'amrood', 'vitamin-c'], '🍈', { ...FR, nut: N(68, 2.6, 9, 1) }),
  row('Watermelon (Tarbooz)', 'fruits', 'SunGrove', 90, 0, 'g', 2000, ['fresh', 'fruit', 'tarbooz', 'summer'], '🍉', { ...FR, nut: N(30, 0.6, 6, 0.2) }),
  row('Chikoo (Sapota)', 'fruits', 'OrchardFresh', 75, 0, 'g', 500, ['fresh', 'fruit', 'chikoo', 'sapota'], '🥔', { ...FR, nut: N(83, 0.4, 14, 1.1) }),
  row('Pears (Nashpati)', 'fruits', 'OrchardFresh', 160, 10, 'g', 500, ['fresh', 'fruit', 'nashpati'], '🍐', { ...FR, shelf: 8, nut: N(57, 0.4, 10, 0.1) }),
  row('Kiwi (3 pack)', 'fruits', 'SunGrove', 110, 0, 'pc', 3, ['fresh', 'fruit', 'vitamin-c', 'kiwi'], '🥝', { ...FR, shelf: 10, stock: 0, nut: N(61, 1.1, 9, 0.5) }),
  row('Pineapple', 'fruits', 'SunGrove', 65, 0, 'pc', 1, ['fresh', 'fruit', 'ananas'], '🍍', { ...FR, shelf: 5 }),
  row('Lemon (Nimbu)', 'fruits', 'OrchardFresh', 40, 0, 'g', 250, ['fresh', 'fruit', 'nimbu', 'vitamin-c'], '🍋', { ...FR, shelf: 10, nut: N(29, 1.1, 2.5, 0.3) }),

  // ---- more vegetables
  row('Cauliflower (Gobhi)', 'vegetables', 'GreenAcre', 45, 0, 'g', 500, ['fresh', 'vegetable', 'gobhi', 'curry'], '🥦', { ...FR, nut: N(25, 1.9, 1.9, 0.3) }),
  row('Cabbage (Patta Gobhi)', 'vegetables', 'GreenAcre', 30, 0, 'g', 500, ['fresh', 'vegetable', 'patta-gobhi', 'bandh-gobhi'], '🥬', { ...FR, nut: N(25, 1.3, 3.2, 0.1) }),
  row('Brinjal (Baingan)', 'vegetables', 'GreenAcre', 40, 0, 'g', 500, ['fresh', 'vegetable', 'baingan', 'bharta', 'curry'], '🍆', { ...FR, nut: N(25, 1, 3.5, 0.2) }),
  row('Lady Finger (Bhindi)', 'vegetables', 'GreenAcre', 32, 0, 'g', 250, ['fresh', 'vegetable', 'bhindi', 'okra', 'curry'], '🥒', { ...FR, nut: N(33, 1.9, 1.5, 0.2) }),
  row('Green Peas (Matar)', 'vegetables', 'GaonFresh', 50, 0, 'g', 250, ['fresh', 'vegetable', 'matar', 'peas'], '🫛', { ...FR, stock: 0, nut: N(81, 5.4, 5.7, 0.4) }),
  row('Cucumber (Kheera)', 'vegetables', 'GreenAcre', 30, 0, 'g', 500, ['fresh', 'vegetable', 'kheera', 'salad'], '🥒', { ...FR, nut: N(15, 0.7, 1.7, 0.1) }),
  row('Bottle Gourd (Lauki)', 'vegetables', 'GaonFresh', 28, 0, 'g', 500, ['fresh', 'vegetable', 'lauki', 'ghiya', 'curry'], '🥒', { ...FR, nut: N(14, 0.6, 2.5, 0.1) }),
  row('Bitter Gourd (Karela)', 'vegetables', 'GaonFresh', 30, 0, 'g', 250, ['fresh', 'vegetable', 'karela', 'curry'], '🥒', FR),
  row('Green Beans (French Beans)', 'vegetables', 'LeafyLane', 36, 0, 'g', 250, ['fresh', 'vegetable', 'beans', 'stir-fry'], '🫛', { ...FR, nut: N(31, 1.8, 3.3, 0.2) }),
  row('Ginger (Adrak)', 'vegetables', 'GaonFresh', 24, 0, 'g', 100, ['fresh', 'vegetable', 'adrak', 'curry-base', 'masala'], '🫚', { shelf: 14, mins: 15, nut: N(80, 1.8, 1.7, 0.8) }),
  row('Garlic (Lehsun)', 'vegetables', 'GaonFresh', 32, 0, 'g', 100, ['fresh', 'vegetable', 'lehsun', 'curry-base', 'masala'], '🧄', { shelf: 30, mins: 15, nut: N(149, 6.4, 1, 0.5) }),
  row('Green Chillies (Hari Mirch)', 'vegetables', 'GaonFresh', 14, 0, 'g', 100, ['fresh', 'vegetable', 'hari-mirch', 'curry-base', 'spicy'], '🌶️', { ...FR, nut: N(40, 2, 5, 0.2) }),
  row('Coriander Leaves (Hara Dhania)', 'vegetables', 'LeafyLane', 15, 0, 'g', 100, ['fresh', 'leafy', 'dhania', 'coriander', 'garnish'], '🌿', { shelf: 3, mins: 15 }),
  row('Mint Leaves (Pudina)', 'vegetables', 'LeafyLane', 12, 0, 'g', 50, ['fresh', 'leafy', 'pudina', 'mint', 'garnish'], '🌿', { shelf: 3, mins: 15 }),
  row('Fenugreek Leaves (Methi)', 'vegetables', 'LeafyLane', 22, 0, 'g', 250, ['fresh', 'leafy', 'methi', 'iron'], '🥬', { shelf: 3, mins: 15 }),
  row('Curry Leaves (Kadi Patta)', 'vegetables', 'LeafyLane', 10, 0, 'g', 50, ['fresh', 'leafy', 'kadi-patta', 'curry-leaf', 'tadka'], '🌿', { shelf: 4, mins: 15 }),
  row('Sweet Potato (Shakarkandi)', 'vegetables', 'GaonFresh', 44, 0, 'g', 500, ['fresh', 'vegetable', 'shakarkandi', 'fasting'], '🍠', { ...FR, shelf: 12, nut: N(86, 1.6, 4.2, 0.1) }),
  row('Beetroot (Chukandar)', 'vegetables', 'GreenAcre', 35, 0, 'g', 500, ['fresh', 'vegetable', 'chukandar', 'salad'], '🥕', { ...FR, shelf: 10, nut: N(43, 1.6, 6.8, 0.2) }),
  row('Radish (Mooli)', 'vegetables', 'GaonFresh', 25, 0, 'g', 500, ['fresh', 'vegetable', 'mooli', 'salad'], '🥕', FR),
  row('Drumstick (Sahjan)', 'vegetables', 'GaonFresh', 38, 0, 'g', 250, ['fresh', 'vegetable', 'sahjan', 'moringa', 'sambar'], '🥒', FR),
  row('Button Mushrooms', 'vegetables', 'LeafyLane', 55, 5, 'g', 200, ['fresh', 'vegetable', 'mushroom', 'stir-fry'], '🍄', { ...FR, shelf: 4, stock: 0, nut: N(22, 3.1, 2, 0.3) }),
  row('Sweet Corn (2 pc)', 'vegetables', 'GaonFresh', 40, 0, 'pc', 2, ['fresh', 'vegetable', 'bhutta', 'corn'], '🌽', { ...FR, shelf: 3 }),

  // ---- dairy (ml items only, so paneer / curd substitutes stay unchanged)
  row('Full Cream Milk 500 ml', 'dairy', 'DailyDairy', 35, 0, 'ml', 500, ['dairy', 'staple', 'doodh', 'chai'], '🥛', { diet: V, allergens: ['milk'], shelf: 3, mins: 15, nut: N(70, 3.2, 4.7, 4.5) }),
  row('Sweet Lassi 200 ml', 'dairy', 'DailyDairy', 25, 0, 'ml', 200, ['dairy', 'lassi', 'drink', 'summer'], '🥛', { diet: V, allergens: ['milk'], shelf: 10, mins: 15 }),
  row('Masala Chaas 200 ml', 'dairy', 'DailyDairy', 15, 0, 'ml', 200, ['dairy', 'chaas', 'buttermilk', 'drink', 'summer'], '🥛', { diet: V, allergens: ['milk'], shelf: 10, mins: 15 }),
  row('Fresh Cream 200 ml', 'dairy', 'DailyDairy', 62, 0, 'ml', 200, ['dairy', 'cream', 'malai', 'curry-base'], '🥛', { diet: V, allergens: ['milk'], shelf: 20, mins: 15 }),

  // ---- dals & pulses
  row('Moong Dal Yellow 1 kg', 'pulses', 'RasoiRoyale', 165, 8, 'g', 1000, ['dal', 'moong-dal', 'protein', 'khichdi'], '🫘', { nut: N(347, 24, 2, 1.2), shelf: 365 }),
  row('Moong Whole Sabut 500 g', 'pulses', 'RasoiRoyale', 95, 5, 'g', 500, ['dal', 'sabut-moong', 'green-moong', 'protein', 'sprouts'], '🫘', { nut: N(347, 24, 2, 1.2), shelf: 365 }),
  row('Chana Dal 1 kg', 'pulses', 'RasoiRoyale', 120, 5, 'g', 1000, ['dal', 'chana-dal', 'protein'], '🫘', { nut: N(364, 20, 2, 6), shelf: 365 }),
  row('Urad Dal Split 500 g', 'pulses', 'RasoiRoyale', 98, 0, 'g', 500, ['dal', 'urad-dal', 'protein', 'dosa', 'idli'], '🫘', { nut: N(341, 25, 1, 1.6), shelf: 365 }),
  row('Urad Dal Whole Black 500 g', 'pulses', 'RasoiRoyale', 105, 0, 'g', 500, ['dal', 'sabut-urad', 'kali-dal', 'dal-makhani', 'protein'], '🫘', { nut: N(341, 25, 1, 1.6), shelf: 365 }),
  row('Masoor Dal 1 kg', 'pulses', 'RasoiRoyale', 110, 5, 'g', 1000, ['dal', 'masoor-dal', 'red-lentil', 'protein'], '🫘', { nut: N(352, 25, 2, 1.1), shelf: 365 }),
  row('Rajma Red Kidney Beans 500 g', 'pulses', 'RasoiRoyale', 98, 0, 'g', 500, ['rajma', 'kidney-beans', 'protein', 'rajma-chawal'], '🫘', { nut: N(333, 24, 2, 0.8), shelf: 365 }),
  row('Kabuli Chana 1 kg', 'pulses', 'RasoiRoyale', 150, 6, 'g', 1000, ['chole', 'kabuli-chana', 'chickpeas', 'protein'], '🫘', { nut: N(364, 19, 11, 6), shelf: 365 }),
  row('Kala Chana 500 g', 'pulses', 'RasoiRoyale', 70, 0, 'g', 500, ['kala-chana', 'black-chickpeas', 'protein', 'sprouts'], '🫘', { nut: N(360, 20, 2, 5), shelf: 365 }),
  row('Lobia Black-eyed Peas 500 g', 'pulses', 'RasoiRoyale', 85, 0, 'g', 500, ['lobia', 'chawli', 'black-eyed-peas', 'protein'], '🫘', { nut: N(336, 24, 2, 1.3), shelf: 365 }),
  row('Dried Green Peas 500 g', 'pulses', 'RasoiRoyale', 68, 0, 'g', 500, ['matar', 'dried-peas', 'ragda', 'protein'], '🫛', { nut: N(341, 23, 8, 1.2), shelf: 365 }),
  row('Soya Chunks 200 g', 'pulses', 'NutriNook', 48, 0, 'g', 200, ['soya-chunks', 'nutrela', 'meal-maker', 'high-protein', 'protein'], '🫘', { allergens: ['soy'], nut: N(345, 52, 7, 0.5), shelf: 270 }),

  // ---- rice, atta & flours
  row('Sona Masoori Rice 5 kg', 'rice-flours', 'KisanKhet', 340, 12, 'g', 5000, ['rice', 'chawal', 'sona-masoori', 'south-indian', 'staple'], '🍚', { nut: N(130, 2.7, 0, 0.3), shelf: 365 }),
  row('Brown Rice 1 kg', 'rice-flours', 'KisanKhet', 120, 5, 'g', 1000, ['rice', 'brown-rice', 'healthy', 'fibre'], '🍚', { nut: N(111, 2.6, 0.4, 0.9), shelf: 365 }),
  row('Poha Thick Flattened Rice 500 g', 'rice-flours', 'KisanKhet', 45, 0, 'g', 500, ['poha', 'flattened-rice', 'breakfast', 'chivda'], '🍚', { nut: N(346, 6.6, 0.5, 1.2), shelf: 240 }),
  row('Besan Gram Flour 500 g', 'rice-flours', 'MaharajaMills', 68, 5, 'g', 500, ['besan', 'gram-flour', 'pakora', 'kadhi', 'dhokla'], '🌾', { nut: N(387, 22, 11, 6.7), shelf: 240 }),
  row('Maida Refined Flour 1 kg', 'rice-flours', 'MaharajaMills', 52, 0, 'g', 1000, ['maida', 'refined-flour', 'baking', 'naan'], '🌾', { diet: VG, allergens: ['gluten'], nut: N(348, 10, 0.3, 0.9), shelf: 180 }),
  row('Suji Rava Semolina 500 g', 'rice-flours', 'MaharajaMills', 42, 0, 'g', 500, ['suji', 'rava', 'semolina', 'upma', 'halwa'], '🌾', { diet: VG, allergens: ['gluten'], nut: N(348, 12.5, 1, 1), shelf: 180 }),
  row('Rice Flour Chawal Atta 500 g', 'rice-flours', 'MaharajaMills', 38, 0, 'g', 500, ['rice-flour', 'chawal-atta', 'dosa', 'idiyappam'], '🌾', { nut: N(366, 6, 0, 1.4), shelf: 240 }),
  row('Ragi Flour Nachni 500 g', 'rice-flours', 'KisanKhet', 58, 0, 'g', 500, ['ragi', 'nachni', 'finger-millet', 'healthy', 'millet'], '🌾', { nut: N(328, 7.3, 0.4, 1.3), shelf: 180 }),
  row('Jowar Flour 500 g', 'rice-flours', 'KisanKhet', 44, 0, 'g', 500, ['jowar', 'sorghum', 'bhakri', 'millet', 'healthy'], '🌾', { nut: N(349, 10, 2, 1.9), shelf: 180 }),
  row('Bajra Flour 500 g', 'rice-flours', 'KisanKhet', 42, 0, 'g', 500, ['bajra', 'pearl-millet', 'millet', 'rotla', 'healthy'], '🌾', { nut: N(361, 11.6, 1, 5), shelf: 120 }),
  row('Multigrain Atta 5 kg', 'rice-flours', 'MaharajaMills', 345, 10, 'g', 5000, ['atta', 'multigrain', 'roti', 'healthy', 'fibre'], '🌾', { diet: VG, allergens: ['gluten'], shelf: 120 }),
  row('Corn Flour 200 g', 'rice-flours', 'MaharajaMills', 38, 0, 'g', 200, ['corn-flour', 'cornstarch', 'thickener', 'manchurian'], '🌽', { nut: N(381, 0.3, 0, 0.1), shelf: 365 }),
  row('Sabudana Sago 500 g', 'rice-flours', 'KisanKhet', 80, 0, 'g', 500, ['sabudana', 'sago', 'fasting', 'vrat', 'khichdi'], '⚪', { nut: N(351, 0.2, 3, 0.2), shelf: 365 }),
  row('Vermicelli Seviyan 400 g', 'rice-flours', 'MaharajaMills', 52, 0, 'g', 400, ['seviyan', 'vermicelli', 'kheer', 'upma'], '🍜', { diet: VG, allergens: ['gluten'], shelf: 240 }),
  row('Idli Rava 500 g', 'rice-flours', 'KisanKhet', 48, 0, 'g', 500, ['idli-rava', 'idli', 'south-indian', 'breakfast'], '🌾', { shelf: 180 }),
  row('Dalia Broken Wheat 500 g', 'rice-flours', 'MaharajaMills', 44, 0, 'g', 500, ['dalia', 'daliya', 'broken-wheat', 'porridge', 'healthy', 'breakfast'], '🌾', { diet: VG, allergens: ['gluten'], nut: N(342, 12, 1, 1.5), shelf: 180 }),

  // ---- masalas & spices
  row('Red Chilli Powder (Lal Mirch) 200 g', 'spices', 'MasalaMandi', 82, 0, 'g', 200, ['masala', 'lal-mirch', 'red-chilli', 'spicy', 'powder'], '🌶️', { shelf: 365 }),
  row('Kashmiri Chilli Powder 100 g', 'spices', 'MasalaMandi', 78, 5, 'g', 100, ['masala', 'kashmiri-mirch', 'red-chilli', 'colour', 'powder'], '🌶️', { shelf: 365 }),
  row('Coriander Powder (Dhania) 200 g', 'spices', 'MasalaMandi', 56, 0, 'g', 200, ['masala', 'dhania-powder', 'coriander', 'powder'], '🌿', { shelf: 365 }),
  row('Cumin Seeds (Jeera) 100 g', 'spices', 'MasalaMandi', 72, 0, 'g', 100, ['masala', 'jeera', 'cumin', 'tadka', 'whole-spice'], '🌿', { shelf: 365 }),
  row('Cumin Powder (Jeera Powder) 100 g', 'spices', 'MasalaMandi', 74, 0, 'g', 100, ['masala', 'jeera-powder', 'cumin', 'powder'], '🌿', { shelf: 365 }),
  row('Mustard Seeds (Rai) 100 g', 'spices', 'MasalaMandi', 28, 0, 'g', 100, ['masala', 'rai', 'sarson', 'mustard', 'tadka', 'whole-spice'], '🌿', { shelf: 365 }),
  row('Black Pepper (Kali Mirch) 50 g', 'spices', 'MasalaMandi', 68, 0, 'g', 50, ['masala', 'kali-mirch', 'black-pepper', 'whole-spice'], '⚫', { shelf: 365 }),
  row('Green Cardamom (Elaichi) 25 g', 'spices', 'MasalaMandi', 135, 10, 'g', 25, ['masala', 'elaichi', 'cardamom', 'chai', 'whole-spice', 'premium'], '🌿', { shelf: 365 }),
  row('Cloves (Laung) 25 g', 'spices', 'MasalaMandi', 62, 0, 'g', 25, ['masala', 'laung', 'cloves', 'whole-spice'], '🌿', { shelf: 365 }),
  row('Cinnamon Sticks (Dalchini) 50 g', 'spices', 'MasalaMandi', 48, 0, 'g', 50, ['masala', 'dalchini', 'cinnamon', 'whole-spice'], '🌿', { shelf: 365 }),
  row('Bay Leaves (Tej Patta) 25 g', 'spices', 'MasalaMandi', 24, 0, 'g', 25, ['masala', 'tej-patta', 'bay-leaf', 'whole-spice'], '🍃', { shelf: 365 }),
  row('Fennel Seeds (Saunf) 100 g', 'spices', 'MasalaMandi', 46, 0, 'g', 100, ['masala', 'saunf', 'fennel', 'mouth-freshener'], '🌿', { shelf: 365 }),
  row('Fenugreek Seeds (Methi Dana) 100 g', 'spices', 'MasalaMandi', 30, 0, 'g', 100, ['masala', 'methi-dana', 'fenugreek', 'pickle'], '🌿', { shelf: 365 }),
  row('Carom Seeds (Ajwain) 50 g', 'spices', 'MasalaMandi', 34, 0, 'g', 50, ['masala', 'ajwain', 'carom', 'paratha'], '🌿', { shelf: 365 }),
  row('Asafoetida (Hing) 50 g', 'spices', 'MasalaMandi', 95, 5, 'g', 50, ['masala', 'hing', 'asafoetida', 'tadka', 'dal'], '🟡', { shelf: 365 }),
  row('Chaat Masala 100 g', 'spices', 'MasalaMandi', 58, 0, 'g', 100, ['masala', 'chaat-masala', 'chaat', 'snack-masala', 'blend'], '🌶️', { shelf: 270 }),
  row('Chole Masala 100 g', 'spices', 'MasalaMandi', 62, 0, 'g', 100, ['masala', 'chole-masala', 'chole', 'chana', 'blend'], '🌶️', { shelf: 270 }),
  row('Pav Bhaji Masala 100 g', 'spices', 'MasalaMandi', 64, 0, 'g', 100, ['masala', 'pav-bhaji-masala', 'pav-bhaji', 'blend'], '🌶️', { shelf: 270 }),
  row('Sambar Masala 100 g', 'spices', 'SouthSpice', 60, 0, 'g', 100, ['masala', 'sambar-masala', 'sambar', 'south-indian', 'blend'], '🌶️', { shelf: 270 }),
  row('Biryani Masala 50 g', 'spices', 'MasalaMandi', 52, 0, 'g', 50, ['masala', 'biryani-masala', 'biryani', 'pulao', 'blend'], '🌶️', { shelf: 270 }),
  row('Kitchen King Masala 100 g', 'spices', 'MasalaMandi', 62, 0, 'g', 100, ['masala', 'kitchen-king', 'sabzi-masala', 'blend'], '🌶️', { shelf: 270 }),
  row('Rajma Masala 100 g', 'spices', 'MasalaMandi', 58, 0, 'g', 100, ['masala', 'rajma-masala', 'rajma', 'blend'], '🌶️', { shelf: 270 }),
  row('Kasuri Methi 25 g', 'spices', 'MasalaMandi', 32, 0, 'g', 25, ['masala', 'kasuri-methi', 'dried-fenugreek', 'butter-masala'], '🌿', { shelf: 270 }),
  row('Dry Mango Powder (Amchur) 100 g', 'spices', 'MasalaMandi', 48, 0, 'g', 100, ['masala', 'amchur', 'aamchur', 'sour', 'powder'], '🥭', { shelf: 365 }),
  row('Black Salt (Kala Namak) 200 g', 'spices', 'MasalaMandi', 36, 0, 'g', 200, ['kala-namak', 'black-salt', 'chaat', 'raita'], '⚫', { shelf: 730 }),
  row('Rock Salt (Sendha Namak) 500 g', 'spices', 'MasalaMandi', 55, 0, 'g', 500, ['sendha-namak', 'rock-salt', 'fasting', 'vrat'], '⚪', { shelf: 730 }),
  row('Dried Red Chillies (Sabut Lal Mirch) 100 g', 'spices', 'MasalaMandi', 40, 0, 'g', 100, ['masala', 'sabut-lal-mirch', 'dried-chilli', 'tadka', 'whole-spice'], '🌶️', { shelf: 365 }),
  row('Saffron (Kesar) 1 g', 'spices', 'MasalaMandi', 250, 10, 'g', 1, ['masala', 'kesar', 'saffron', 'premium', 'biryani', 'kheer'], '🟠', { shelf: 730 }),
  row('Tamarind (Imli) 200 g', 'spices', 'SouthSpice', 38, 0, 'g', 200, ['imli', 'tamarind', 'sour', 'sambar', 'chutney'], '🟤', { shelf: 365 }),

  // ---- ghee & oils
  row('Pure Cow Ghee 500 ml', 'oils-ghee', 'KesariFarms', 340, 8, 'ml', 500, ['ghee', 'cow-ghee', 'cooking', 'tadka', 'staple'], '🫙', { diet: V, allergens: ['milk'], nut: N(900, 0, 0, 100), shelf: 365 }),
  row('Pure Cow Ghee 1 L', 'oils-ghee', 'KesariFarms', 650, 10, 'ml', 1000, ['ghee', 'cow-ghee', 'cooking', 'tadka', 'staple'], '🫙', { diet: V, allergens: ['milk'], nut: N(900, 0, 0, 100), shelf: 365 }),
  row('Mustard Oil (Kachi Ghani) 1 L', 'oils-ghee', 'KesariFarms', 190, 5, 'ml', 1000, ['oil', 'sarson-ka-tel', 'mustard-oil', 'pickle', 'cooking'], '🫙', { nut: N(900, 0, 0, 100), shelf: 365 }),
  row('Groundnut Oil 1 L', 'oils-ghee', 'KesariFarms', 220, 8, 'ml', 1000, ['oil', 'moongphali-tel', 'groundnut-oil', 'frying', 'cooking'], '🫙', { allergens: ['peanut'], nut: N(900, 0, 0, 100), shelf: 365 }),
  row('Coconut Oil 500 ml', 'oils-ghee', 'DakshinDelights', 175, 0, 'ml', 500, ['oil', 'nariyal-tel', 'coconut-oil', 'south-indian', 'cooking'], '🥥', { nut: N(900, 0, 0, 100), shelf: 540 }),
  row('Sesame Oil (Til Ka Tel) 500 ml', 'oils-ghee', 'KesariFarms', 210, 5, 'ml', 500, ['oil', 'til-oil', 'sesame-oil', 'cooking'], '🫙', { nut: N(900, 0, 0, 100), shelf: 365 }),
  row('Rice Bran Oil 1 L', 'oils-ghee', 'KesariFarms', 165, 6, 'ml', 1000, ['oil', 'rice-bran-oil', 'healthy', 'cooking'], '🫙', { nut: N(900, 0, 0, 100), shelf: 365 }),
  row('Extra Virgin Olive Oil 500 ml', 'oils-ghee', 'NutriNook', 540, 15, 'ml', 500, ['oil', 'olive-oil', 'healthy', 'salad', 'premium'], '🫒', { nut: N(900, 0, 0, 100), shelf: 540 }),

  // ---- pickles, papad & sauces
  row('Mango Pickle (Aam Ka Achar) 400 g', 'pickles', 'PindiPickles', 110, 8, 'g', 400, ['achar', 'aam-ka-achar', 'mango-pickle', 'pickle', 'side'], '🥭', { shelf: 365 }),
  row('Mixed Vegetable Pickle 400 g', 'pickles', 'PindiPickles', 105, 5, 'g', 400, ['achar', 'mixed-pickle', 'pickle', 'side'], '🥒', { shelf: 365 }),
  row('Lemon Pickle (Nimbu Achar) 400 g', 'pickles', 'PindiPickles', 98, 0, 'g', 400, ['achar', 'nimbu-achar', 'lemon-pickle', 'pickle', 'side'], '🍋', { shelf: 365 }),
  row('Green Chilli Pickle 300 g', 'pickles', 'PindiPickles', 90, 0, 'g', 300, ['achar', 'mirch-achar', 'chilli-pickle', 'pickle', 'spicy'], '🌶️', { shelf: 365 }),
  row('Garlic Pickle 300 g', 'pickles', 'PindiPickles', 95, 0, 'g', 300, ['achar', 'lehsun-achar', 'garlic-pickle', 'pickle'], '🧄', { shelf: 365 }),
  row('Urad Papad 200 g', 'pickles', 'PindiPickles', 58, 0, 'g', 200, ['papad', 'papadum', 'side', 'crispy'], '🫓', { shelf: 270 }),
  row('Masala Papad 200 g', 'pickles', 'PindiPickles', 62, 0, 'g', 200, ['papad', 'masala-papad', 'side', 'crispy'], '🫓', { shelf: 270 }),
  row('Tomato Ketchup 500 g', 'pickles', 'FlavourFiesta', 99, 10, 'g', 500, ['ketchup', 'sauce', 'tomato-sauce', 'kids'], '🍅', { shelf: 365 }),
  row('Green Chutney Mint-Coriander 200 g', 'pickles', 'FlavourFiesta', 75, 0, 'g', 200, ['chutney', 'hari-chutney', 'green-chutney', 'chaat', 'dip'], '🌿', { shelf: 180 }),
  row('Schezwan Chutney 250 g', 'pickles', 'FlavourFiesta', 95, 5, 'g', 250, ['chutney', 'schezwan', 'indo-chinese', 'dip', 'spicy'], '🌶️', { shelf: 240 }),
  row('Eggless Mayonnaise 250 g', 'pickles', 'FlavourFiesta', 85, 0, 'g', 250, ['mayonnaise', 'mayo', 'sandwich', 'dip'], '🥣', { diet: V, shelf: 180 }),

  // ---- namkeen & mithai
  row('Aloo Bhujia 400 g', 'namkeen-sweets', 'CrunchCo', 90, 0, 'g', 400, ['namkeen', 'aloo-bhujia', 'bhujia', 'tea-time', 'snack'], '🍿', { shelf: 120 }),
  row('Moong Dal Namkeen 200 g', 'namkeen-sweets', 'CrunchCo', 55, 0, 'g', 200, ['namkeen', 'moong-dal-namkeen', 'tea-time', 'snack'], '🍿', { shelf: 120 }),
  row('Plain Sev 200 g', 'namkeen-sweets', 'CrunchCo', 48, 0, 'g', 200, ['namkeen', 'sev', 'bhel', 'snack'], '🍿', { shelf: 120 }),
  row('Navratan Mixture 400 g', 'namkeen-sweets', 'CrunchCo', 100, 5, 'g', 400, ['namkeen', 'mixture', 'chivda', 'tea-time', 'snack'], '🍿', { allergens: ['peanut'], shelf: 120 }),
  row('Methi Khakhra 200 g', 'namkeen-sweets', 'GujaratiGhar', 62, 0, 'g', 200, ['khakhra', 'methi-khakhra', 'gujarati', 'healthy', 'tea-time'], '🫓', { diet: VG, allergens: ['gluten'], shelf: 120 }),
  row('Banana Chips 200 g', 'namkeen-sweets', 'DakshinDelights', 70, 0, 'g', 200, ['namkeen', 'banana-chips', 'kerala', 'chips', 'snack'], '🍌', { shelf: 120 }),
  row('Murukku South Indian Snack 200 g', 'namkeen-sweets', 'DakshinDelights', 66, 0, 'g', 200, ['namkeen', 'murukku', 'chakli', 'south-indian', 'snack'], '🍿', { shelf: 120 }),
  row('Soan Papdi 250 g', 'namkeen-sweets', 'MithaiGhar', 120, 0, 'g', 250, ['mithai', 'sweets', 'soan-papdi', 'festival', 'gift'], '🍬', { diet: V, allergens: ['gluten', 'milk', 'nuts'], shelf: 60 }),
  row('Besan Ladoo 250 g', 'namkeen-sweets', 'MithaiGhar', 185, 5, 'g', 250, ['mithai', 'sweets', 'besan-ladoo', 'ladoo', 'festival'], '🟡', { diet: V, allergens: ['milk'], shelf: 30 }),
  row('Motichoor Ladoo 250 g', 'namkeen-sweets', 'MithaiGhar', 195, 0, 'g', 250, ['mithai', 'sweets', 'motichoor-ladoo', 'ladoo', 'festival'], '🟠', { diet: V, allergens: ['milk'], shelf: 20 }),
  row('Kaju Katli 250 g', 'namkeen-sweets', 'MithaiGhar', 340, 10, 'g', 250, ['mithai', 'sweets', 'kaju-katli', 'cashew', 'festival', 'gift', 'premium'], '🍬', { diet: V, allergens: ['milk', 'nuts'], shelf: 30 }),
  row('Rasgulla Tin 1 kg', 'namkeen-sweets', 'MithaiGhar', 230, 8, 'g', 1000, ['mithai', 'sweets', 'rasgulla', 'bengali', 'dessert'], '⚪', { diet: V, allergens: ['milk'], shelf: 240 }),
  row('Gulab Jamun Tin 1 kg', 'namkeen-sweets', 'MithaiGhar', 245, 8, 'g', 1000, ['mithai', 'sweets', 'gulab-jamun', 'dessert', 'festival'], '🟤', { diet: V, allergens: ['milk', 'gluten'], shelf: 240 }),
  row('Peanut Chikki 200 g', 'namkeen-sweets', 'MithaiGhar', 60, 0, 'g', 200, ['chikki', 'peanut-chikki', 'sweets', 'jaggery', 'winter'], '🥜', { allergens: ['peanut'], shelf: 120 }),
  row('Jaggery (Gur) 500 g', 'namkeen-sweets', 'KisanKhet', 55, 0, 'g', 500, ['gur', 'jaggery', 'gud', 'sweetener', 'healthy'], '🟤', { nut: N(383, 0.4, 97, 0.1), shelf: 365 }),

  // ---- dry fruits & nuts
  row('Almonds (Badam) 250 g', 'dry-fruits', 'RoyalHarvest', 255, 10, 'g', 250, ['badam', 'almonds', 'dry-fruit', 'protein', 'healthy'], '🌰', { allergens: ['nuts'], nut: N(579, 21, 4.4, 50), shelf: 270 }),
  row('Cashews (Kaju) 250 g', 'dry-fruits', 'RoyalHarvest', 260, 8, 'g', 250, ['kaju', 'cashew', 'dry-fruit', 'cooking'], '🌰', { allergens: ['nuts'], nut: N(553, 18, 6, 44), shelf: 270 }),
  row('Raisins (Kishmish) 250 g', 'dry-fruits', 'RoyalHarvest', 110, 5, 'g', 250, ['kishmish', 'raisins', 'dry-fruit', 'kheer'], '🍇', { nut: N(299, 3, 59, 0.5), shelf: 270 }),
  row('Pistachios (Pista) 200 g', 'dry-fruits', 'RoyalHarvest', 290, 10, 'g', 200, ['pista', 'pistachio', 'dry-fruit', 'premium'], '🌰', { allergens: ['nuts'], nut: N(562, 20, 8, 45), shelf: 270 }),
  row('Walnuts (Akhrot) 200 g', 'dry-fruits', 'RoyalHarvest', 240, 5, 'g', 200, ['akhrot', 'walnut', 'dry-fruit', 'omega-3'], '🌰', { allergens: ['nuts'], nut: N(654, 15, 2.6, 65), shelf: 270 }),
  row('Dates (Khajoor) 500 g', 'dry-fruits', 'RoyalHarvest', 190, 8, 'g', 500, ['khajoor', 'dates', 'dry-fruit', 'iron', 'healthy'], '🟤', { nut: N(277, 1.8, 66, 0.2), shelf: 270 }),
  row('Dried Figs (Anjeer) 250 g', 'dry-fruits', 'RoyalHarvest', 330, 10, 'g', 250, ['anjeer', 'figs', 'dry-fruit', 'premium'], '🟣', { nut: N(249, 3.3, 48, 0.9), shelf: 270 }),
  row('Raw Peanuts (Moongphali) 500 g', 'dry-fruits', 'KisanKhet', 90, 0, 'g', 500, ['moongphali', 'peanuts', 'raw-peanut', 'protein', 'poha'], '🥜', { allergens: ['peanut'], nut: N(567, 26, 4.7, 49), shelf: 180 }),
  row('Makhana Fox Nuts 100 g', 'dry-fruits', 'NutriNook', 150, 10, 'g', 100, ['makhana', 'fox-nuts', 'lotus-seeds', 'fasting', 'vrat', 'kheer'], '⚪', { nut: N(347, 9.7, 0, 0.1), shelf: 240 }),
  row('Dry Coconut (Khopra) 200 g', 'dry-fruits', 'DakshinDelights', 98, 0, 'g', 200, ['khopra', 'dry-coconut', 'copra', 'sweets'], '🥥', { shelf: 180 }),
  row('Mixed Dry Fruits 500 g', 'dry-fruits', 'RoyalHarvest', 520, 12, 'g', 500, ['mixed-dry-fruits', 'dry-fruit', 'gift', 'festival', 'premium'], '🌰', { allergens: ['nuts'], shelf: 240 }),
  row('Flax Seeds (Alsi) 200 g', 'dry-fruits', 'NutriNook', 75, 0, 'g', 200, ['alsi', 'flax-seeds', 'omega-3', 'healthy', 'seeds'], '🟤', { nut: N(534, 18, 1.6, 42), shelf: 270 }),

  // ---- ready mixes & breakfast
  row('Idli Mix 500 g', 'ready-mixes', 'DakshinDelights', 85, 0, 'g', 500, ['idli', 'idli-mix', 'south-indian', 'breakfast', 'instant'], '🍚', { diet: VG, shelf: 180 }),
  row('Dosa Mix 500 g', 'ready-mixes', 'DakshinDelights', 90, 0, 'g', 500, ['dosa', 'dosa-mix', 'south-indian', 'breakfast', 'instant'], '🥞', { diet: VG, shelf: 180 }),
  row('Upma Mix 200 g', 'ready-mixes', 'DakshinDelights', 52, 0, 'g', 200, ['upma', 'upma-mix', 'south-indian', 'breakfast', 'instant'], '🍛', { diet: VG, allergens: ['gluten'], shelf: 180 }),
  row('Dhokla Mix 250 g', 'ready-mixes', 'GujaratiGhar', 68, 0, 'g', 250, ['dhokla', 'dhokla-mix', 'gujarati', 'breakfast', 'instant'], '🟡', { shelf: 180 }),
  row('Poha Masala Mix 200 g', 'ready-mixes', 'GujaratiGhar', 60, 0, 'g', 200, ['poha', 'poha-mix', 'breakfast', 'instant'], '🍛', { shelf: 150 }),
  row('Gulab Jamun Mix 200 g', 'ready-mixes', 'MithaiGhar', 78, 0, 'g', 200, ['gulab-jamun', 'gulab-jamun-mix', 'dessert', 'instant', 'festival'], '🟤', { diet: V, allergens: ['milk', 'gluten'], shelf: 180 }),
  row('Khichdi Mix Moong 500 g', 'ready-mixes', 'RasoiRoyale', 95, 0, 'g', 500, ['khichdi', 'khichdi-mix', 'comfort', 'quick', 'instant'], '🍲', { shelf: 240 }),
  row('Besan Chilla Mix 200 g', 'ready-mixes', 'GujaratiGhar', 58, 0, 'g', 200, ['chilla', 'cheela', 'besan', 'breakfast', 'instant'], '🥞', { shelf: 150 }),
  row('Medu Vada Mix 200 g', 'ready-mixes', 'DakshinDelights', 62, 0, 'g', 200, ['vada', 'medu-vada', 'south-indian', 'breakfast', 'instant'], '🍩', { shelf: 180 }),
  row('Penne Pasta 500 g', 'ready-mixes', 'QuickBowl', 98, 10, 'g', 500, ['pasta', 'penne', 'quick', 'kids'], '🍝', { diet: VG, allergens: ['gluten'], shelf: 365 }),

  // ---- bread & bakery
  row('Sandwich Bread 400 g', 'bakery', 'BakeWell', 48, 0, 'g', 400, ['bread', 'sandwich-bread', 'breakfast', 'toast'], '🍞', { diet: V, allergens: ['gluten'], shelf: 4, mins: 15 }),
  row('Brown Bread 400 g', 'bakery', 'BakeWell', 55, 0, 'g', 400, ['bread', 'brown-bread', 'healthy', 'breakfast', 'toast'], '🍞', { diet: V, allergens: ['gluten'], shelf: 4, mins: 15 }),
  row('Ladi Pav (6 pc)', 'bakery', 'BakeWell', 30, 0, 'pc', 6, ['pav', 'ladi-pav', 'pav-bhaji', 'vada-pav', 'bun'], '🥖', { diet: V, allergens: ['gluten'], shelf: 3, mins: 15 }),
  row('Burger Buns (4 pc)', 'bakery', 'BakeWell', 40, 0, 'pc', 4, ['bun', 'burger-bun', 'burger', 'kids'], '🍔', { diet: V, allergens: ['gluten'], shelf: 3, mins: 15 }),
  row('Tea Rusk 300 g', 'bakery', 'BakeWell', 60, 0, 'g', 300, ['rusk', 'toast', 'chai', 'tea-time'], '🍪', { diet: V, allergens: ['gluten'], shelf: 120 }),
  row('Atta Biscuits 300 g', 'bakery', 'BakeWell', 45, 0, 'g', 300, ['biscuits', 'atta-biscuit', 'tea-time', 'chai'], '🍪', { diet: V, allergens: ['gluten'], shelf: 150 }),
  row('Khari Puff Biscuits 200 g', 'bakery', 'BakeWell', 50, 0, 'g', 200, ['khari', 'puff', 'chai', 'tea-time'], '🥐', { diet: V, allergens: ['gluten'], shelf: 60 }),
  row('Frozen Malabar Parotta (5 pc)', 'bakery', 'DakshinDelights', 95, 0, 'pc', 5, ['parotta', 'paratha', 'kerala', 'frozen', 'dinner'], '🫓', { diet: V, allergens: ['gluten'], shelf: 90 }),
  row('Ready Chapati (10 pc)', 'bakery', 'GaonFresh', 60, 0, 'pc', 10, ['chapati', 'roti', 'phulka', 'dinner', 'ready'], '🫓', { diet: VG, allergens: ['gluten'], shelf: 3, mins: 15 }),

  // ---- beverages
  row('Masala Chai Tea 250 g', 'beverages', 'ChaiBagan', 140, 5, 'g', 250, ['tea', 'masala-chai', 'chai', 'chai-patti', 'breakfast'], '🍵', { shelf: 365 }),
  row('Filter Coffee Powder 200 g', 'beverages', 'DakshinDelights', 175, 0, 'g', 200, ['coffee', 'filter-coffee', 'south-indian', 'kaapi', 'breakfast'], '☕', { shelf: 270 }),
  row('Rose Sharbat 750 ml', 'beverages', 'FlavourFiesta', 150, 5, 'ml', 750, ['sharbat', 'rose-sharbat', 'rooh-afza', 'summer', 'drink'], '🌹', { shelf: 540 }),
  row('Aam Panna Drink 200 ml', 'beverages', 'FlavourFiesta', 25, 0, 'ml', 200, ['aam-panna', 'raw-mango', 'summer', 'drink'], '🥭', { shelf: 180 }),
  row('Jaljeera Drink 200 ml', 'beverages', 'FlavourFiesta', 25, 0, 'ml', 200, ['jaljeera', 'summer', 'drink', 'digestive'], '🥤', { shelf: 180 }),

  // ---- personal care & household (Indian everyday items)
  row('Coconut Hair Oil 200 ml', 'personal-care', 'GlowLeaf', 95, 0, 'ml', 200, ['haircare', 'hair-oil', 'nariyal-tel', 'coconut'], '🥥', { shelf: 540, mins: 25 }),
  row('Neem Face Wash 100 ml', 'personal-care', 'NeemNaturals', 115, 10, 'ml', 100, ['skincare', 'neem', 'face-wash', 'herbal'], '🌿', { shelf: 540, mins: 25 }),
  row('Sandalwood Soap (4 pack)', 'personal-care', 'NeemNaturals', 160, 10, 'pc', 4, ['bath', 'chandan', 'sandalwood', 'soap'], '🧼', { shelf: 730, mins: 25 }),
  row('Liquid Hand Wash 250 ml', 'personal-care', 'FreshSmile', 99, 15, 'ml', 250, ['handwash', 'hygiene', 'liquid'], '🧴', { shelf: 540, mins: 25 }),
  row('Incense Sticks Agarbatti (100)', 'household', 'PoojaPure', 85, 0, 'pc', 100, ['pooja', 'agarbatti', 'incense', 'puja'], '🪔', { shelf: 1000, mins: 25 }),
  row('Camphor Kapoor 50 g', 'household', 'PoojaPure', 70, 0, 'g', 50, ['pooja', 'kapoor', 'camphor', 'aarti', 'puja'], '🪔', { shelf: 1000, mins: 25 }),
  row('Cotton Diya Wicks (100)', 'household', 'PoojaPure', 30, 0, 'pc', 100, ['pooja', 'diya', 'batti', 'wicks', 'puja'], '🪔', { shelf: 1000, mins: 25 }),
  row('Safety Matches (10 pack)', 'household', 'ShubhHome', 20, 0, 'pc', 10, ['matchbox', 'diya-salai', 'kitchen'], '🔥', { shelf: 1000, mins: 25 }),
];

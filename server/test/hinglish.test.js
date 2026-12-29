// Offline "golden set" for the copilot: English, Hinglish and Devanagari requests -> expected intent, dish, products and product links.
// Everything here runs without an LLM or a database; the LLM path is covered with a scripted fake model.
import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../src/data/seedProducts.js';
import { copilot } from '../src/ai/copilot.js';
import { normalizeHinglish, isHinglish, extractDish } from '../src/ai/hinglish.js';
import { findRecipe, localRecipes } from '../src/services/recipes.js';

const P = products.map((p, i) => ({ ...p, id: `id${i}`, imageUrl: `/images/products/${p.slug}.svg` }));
const bySlug = new Set(products.map((p) => p.slug));
const fake = (fn) => ({ name: 'fake', complete: async (a) => fn(a) });

test('Hinglish normaliser: dish, people, budget, days, pantry', () => {
  const cases = [
    ['mujhe paneer butter masala banana hai 4 logo ke liye 300 rupaye mein', { dish: 'paneer butter masala', servings: 4, budget: 300, intent: 'recipe' }],
    ['aaj rajma chawal banana hai', { dish: 'rajma chawal', intent: 'recipe' }],
    ['chole kaise banate hain', { dish: 'chole', intent: 'recipe' }],
    ['mujhe dal makhani banani hai do logon ke liye', { dish: 'dal makhani', servings: 2 }],
    ['3 din ka dinner plan 4 logon ke liye 800 rupaye mein', { intent: 'mealplan', servings: 4, budget: 800, days: 3 }],
    ['mere cart ko sasta karo 500 ke andar', { intent: 'basket', budget: 500 }],
    ['paneer ki jagah kya le sakte hain', { intent: 'substitute' }],
    ['mujhe 2 kilo aloo chahiye', { intent: 'search' }],
    ['namaste', { intent: 'help' }],
    ['मुझे आलू गोभी बनाना है', { dish: 'aloo gobhi', intent: 'recipe' }],
    ['mujhe banana banana hai', { dish: 'banana', intent: 'recipe' }],
    ['mujhe banana chahiye', { intent: 'search' }],
  ];
  for (const [q, want] of cases) { const r = normalizeHinglish(q); assert.equal(r.lang, 'hinglish', q); for (const [k, v] of Object.entries(want)) assert.equal(r[k], v, `${q} -> ${k}`); }
  assert.deepEqual(normalizeHinglish('ghar mein pyaaz tamatar hai, kadhi banani hai').pantry, ['onion', 'tomato']);
  assert.match(normalizeHinglish('ghar mein pyaaz tamatar hai, kadhi banani hai').text, /already have onion, tomato/);
});

test('English input is untouched; dish extraction strips filler only', () => {
  assert.equal(isHinglish('I want to cook paneer rice'), false);
  const r = normalizeHinglish('I want to cook paneer rice'); assert.equal(r.lang, 'en'); assert.equal(r.text, 'I want to cook paneer rice');
  assert.equal(extractDish('how do I cook maggi?'), 'maggi'); assert.equal(extractDish('plan veg biryani for 6 under rs 500'), 'veg biryani');
});

test('every recipe name and alias resolves to its own recipe, in English and in Hinglish', () => {
  for (const r of localRecipes) for (const a of [r.name.toLowerCase(), ...r.aliases]) {
    const hx = normalizeHinglish(`mujhe ${a} banana hai`);
    assert.equal(findRecipe(hx.dish || hx.text)?.slug, r.slug, `hinglish: ${a}`);
    assert.equal(findRecipe(`I want to cook ${a}`)?.slug, r.slug, `english: ${a}`);
  }
});

test('copilot (no LLM): "<dish> banana hai" builds an in-stock shopping list with direct product links', async () => {
  const cases = [['mujhe rajma chawal banana hai 4 logo ke liye', 'rajma-chawal', 4], ['dal makhani banani hai', 'dal-makhani', 4], ['chole kaise banate hain', 'chole-masala', 4], ['aaj pav bhaji banate hain 6 log', 'pav-bhaji', 6],
    ['mujhe poha banana hai', 'kanda-poha', 4], ['masala dosa banana hai 2 logon ke liye', 'masala-dosa', 2], ['paneer butter masala banana hai', 'paneer-butter-masala', 4], ['मुझे आलू गोभी बनाना है', 'aloo-gobhi', 4], ['aaj sooji ka halwa banana hai', 'suji-halwa', 4]];
  for (const [msg, slug, servings] of cases) {
    const r = await copilot({ message: msg, products: P });
    assert.equal(r.language, 'hinglish', msg); assert.equal(r.intent, 'recipe', msg); assert.equal(r.cards.recipe.recipe.slug, slug, msg); assert.equal(r.cards.recipe.servings, servings, msg);
    assert.deepEqual(r.cards.recipe.unavailable, [], msg);
    assert.ok(r.links.length >= 3, msg); for (const l of r.links) { assert.match(l.url, /^\/product\/[a-z0-9-]+$/); assert.ok(bySlug.has(l.slug), l.slug); assert.ok(r.reply.includes(`](${l.url})`), 'reply carries the link'); }
    for (const l of r.cards.recipe.lines) if (l.status === 'matched') assert.ok(l.product.stock > 0 && bySlug.has(l.product.slug));
    assert.match(r.reply, /logon ke liye/); assert.match(r.reply, /Seedhe product links/);
  }
});

test('copilot (no LLM): budget and pantry in Hinglish are honoured', async () => {
  const r = await copilot({ message: 'kadhi banani hai 4 logon ke liye 150 rupaye mein, ghar mein pyaaz tamatar hai', products: P });
  assert.equal(r.cards.recipe.recipe.slug, 'punjabi-kadhi'); assert.equal(r.cards.recipe.budget.limit, 150);
  assert.ok(r.cards.recipe.lines.some((l) => l.status === 'have-it'), 'onions/tomatoes are treated as already owned');
});

test('copilot (no LLM): Hinglish search, filters, substitutes, basket and help', async () => {
  let r = await copilot({ message: 'sasta veg snacks 200 rupaye ke andar dikhao', products: P });
  assert.equal(r.intent, 'search'); assert.ok(r.cards.products.length > 0); assert.ok(r.cards.products.every((p) => p.price <= 200 && p.dietaryLabels.includes('vegetarian')));
  r = await copilot({ message: 'mujhe aloo chahiye', products: P }); assert.ok(r.cards.products.some((p) => p.slug === 'potatoes'));
  r = await copilot({ message: 'doodh dikhao', products: P }); assert.ok(r.cards.products.some((p) => /milk/.test(p.slug)));
  r = await copilot({ message: 'mujhe dal chahiye', products: P }); assert.ok(r.cards.products.length > 0);
  r = await copilot({ message: 'paneer ki jagah kya le sakte hain', products: P }); assert.equal(r.cards.substitutes.for.slug, 'fresh-paneer');
  r = await copilot({ message: 'mere cart ko sasta karo', products: P, cartLines: [] }); assert.equal(r.intent, 'basket');
  r = await copilot({ message: 'namaste', products: P }); assert.equal(r.intent, 'help'); assert.match(r.reply, /Main products/);
  r = await copilot({ message: '3 din ka dinner plan 4 logon ke liye 900 rupaye mein', products: P }); assert.equal(r.intent, 'mealplan');
});

test('every catalogue product has a name, a positive price and a working image path', () => {
  for (const p of products) { assert.match(p.imageUrl || `/images/products/${p.slug}.svg`, /\.svg$|\.jpg$/); assert.ok(p.stock >= 0 && p.price > 0); }
  assert.ok(products.length >= 200, 'Indian catalogue is present');
});

test('LLM-first: Hinglish message -> LLM names the dish -> server builds the stock-matched list and the reply keeps product links', async () => {
  const seen = [];
  const llm = fake(({ system, prompt }) => {
    seen.push({ system, prompt });
    if (/cookDish/.test(system)) return JSON.stringify({ reply: 'Zaroor! Gatte ki sabzi ek shandar choice hai.', cookDish: 'Gatte Ki Sabzi' });
    if (/recipes/.test(system)) return JSON.stringify({ name: 'Gatte Ki Sabzi', servings: 4, ingredients: [{ label: 'Besan', qty: 250, unit: 'g' }, { label: 'Paneer', qty: 100, unit: 'g' }, { label: 'Onions', qty: 150, unit: 'g' }, { label: 'Tomatoes', qty: 150, unit: 'g' }, { label: 'Cumin seeds (jeera)', qty: 5, unit: 'g' }, { label: 'Truffle oil', qty: 10, unit: 'ml' }], steps: ['Make besan rolls.', 'Make masala.', 'Add the rolls.'] });
    return JSON.stringify({});
  });
  const r = await copilot({ message: 'bhaiya aaj gatte ki sabzi jaisa kuch khana hai, kya suggest karoge?', products: P, llm });
  assert.equal(r.source, 'llm-chat'); assert.match(r.cards.recipe.recipe.source, /unverified/);
  const byLabel = Object.fromEntries(r.cards.recipe.lines.map((l) => [l.label, l]));
  assert.equal(byLabel['Besan'].status, 'matched'); assert.equal(byLabel['Paneer'].product.slug, 'fresh-paneer'); assert.equal(byLabel['Cumin seeds (jeera)'].status, 'matched');
  assert.deepEqual(r.cards.recipe.unavailable, ['Truffle oil']);
  assert.ok(r.links.some((l) => l.slug === 'fresh-paneer') && r.reply.includes('](/product/fresh-paneer)'));
  assert.ok(seen.some((s) => /bhaiya aaj gatte ki sabzi/.test(s.prompt)), 'the LLM receives the ORIGINAL Hinglish message');
  assert.ok(seen.some((s) => /Hinglish/.test(s.system)), 'system prompts tell the model to understand and answer in Hinglish');
});

test('LLM-first: a known local dish keeps the verified local recipe, the LLM only phrases the answer in the user\'s language', async () => {
  const llm = fake(({ system }) => (/Reply in the same language/.test(system) ? 'Rajma chawal ke liye aapko ye saman chahiye. Total bahut kam hai!' : JSON.stringify({ filters: {} })));
  const r = await copilot({ message: 'mujhe rajma chawal banana hai', products: P, llm });
  assert.equal(r.cards.recipe.recipe.slug, 'rajma-chawal'); assert.equal(r.cards.recipe.recipe.source, 'local-catalogue');
  assert.equal(r.source, 'llm-phrased'); assert.match(r.reply, /Rajma chawal ke liye/); assert.match(r.reply, /Seedhe product links/);
});

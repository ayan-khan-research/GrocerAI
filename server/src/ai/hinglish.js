// Hinglish (Hindi written in English letters) and basic Devanagari understanding for the copilot.
// "mujhe paneer butter masala banana hai 4 logo ke liye 300 rupaye mein"
//   -> { lang: 'hinglish', dish: 'paneer butter masala', servings: 4, budget: 300, text: 'I want to cook paneer butter masala for 4 people under rs 300' }
// The English text feeds the same rule-based parser and recipe matcher as normal English input, so there is one code path to test.
// An LLM (when configured) still receives the user's ORIGINAL message and answers in the user's own language.

const DEVANAGARI = /[\u0900-\u097F]/;
const DEV = {
  'मुझे': 'mujhe', 'हमें': 'humein', 'मेरे': 'mere', 'लिए': 'liye', 'के': 'ke', 'का': 'ka', 'की': 'ki', 'को': 'ko', 'में': 'mein', 'है': 'hai', 'हैं': 'hain', 'और': 'aur', 'या': 'ya', 'से': 'se', 'तक': 'tak',
  'बनाना': 'banana', 'बनानी': 'banana', 'बनाओ': 'banao', 'बनाऊं': 'banau', 'बनाएं': 'banayein', 'चाहिए': 'chahiye', 'चाहता': 'chahta', 'चाहती': 'chahti', 'दिखाओ': 'dikhao', 'बताओ': 'batao', 'कैसे': 'kaise', 'क्या': 'kya',
  'लोगों': 'logon', 'लोग': 'log', 'रुपये': 'rupaye', 'रुपए': 'rupaye', 'सस्ता': 'sasta', 'सस्ती': 'sasti', 'आज': 'aaj', 'खाना': 'khana', 'नाश्ता': 'nashta', 'रेसिपी': 'recipe', 'अंदर': 'andar', 'दिन': 'din',
  'आलू': 'aloo', 'पनीर': 'paneer', 'दाल': 'dal', 'चावल': 'chawal', 'रोटी': 'roti', 'सब्जी': 'sabzi', 'सब्ज़ी': 'sabzi', 'दूध': 'doodh', 'दही': 'dahi', 'प्याज': 'pyaaz', 'प्याज़': 'pyaaz', 'टमाटर': 'tamatar', 'आटा': 'atta',
  'चाय': 'chai', 'राजमा': 'rajma', 'छोले': 'chole', 'पोहा': 'poha', 'खिचड़ी': 'khichdi', 'पराठा': 'paratha', 'पुलाव': 'pulao', 'बिरयानी': 'biryani', 'इडली': 'idli', 'डोसा': 'dosa', 'समोसा': 'samosa', 'कढ़ी': 'kadhi',
  'हलवा': 'halwa', 'खीर': 'kheer', 'लस्सी': 'lassi', 'घी': 'ghee', 'तेल': 'tel', 'नमक': 'namak', 'चीनी': 'chini', 'मसाला': 'masala', 'भिंडी': 'bhindi', 'बैंगन': 'baingan', 'गोभी': 'gobhi', 'मटर': 'matar', 'पालक': 'palak',
};

// Words that only exist in Hinglish. One of these is enough to switch on Hinglish handling.
const MARKERS = new Set('mujhe mujhko mujko mujhse hume humein hamein hamko banana banane banao banau banaun banaye banayein banaiye banado pakana pakane pakaun chahiye chahie chahta chahti chahte kaise kaisa kya liye logon logo rupaye rupay rupaiye sasta sasti saste batao bataiye dikhao dikhaiye dikha aaj kal nahi nahin bina wala wali wale kitna kitne kitni lekin toh abhi hoon hun thoda thodi zyada paas ghar andar bhaiya yaar nashta nasta khana khane khaane saman samaan laao lao mera meri mere hamare hamara namaste namaskar shukriya dhanyavad banate banta banti banata banani banaunga banaungi banega banegi kaise'.split(' '));

const NUMW = { ek: 1, do: 2, teen: 3, char: 4, chaar: 4, paanch: 5, panch: 5, chhe: 6, chhah: 6, che: 6, saat: 7, aath: 8, nau: 9, das: 10, dus: 10 };
const num = (s) => (NUMW[s] ?? Number(s));
const NUMRE = '(\\d+|ek|do|teen|char|chaar|paanch|panch|chhe|chhah|saat|aath|nau|das|dus)';

// Words dropped when pulling the dish name out of a sentence.
const FILLER = new Set(`mujhe mujhko mujko mujhse mera meri mere hume humein hamein hamko hamare hamara main mai hum aaj kal abhi ek thoda thodi thode kuch koi aur ya bhi hi toh to ko ka ki ke se mein me par pe hai hain hoon hun ho tha thi the
kar karo karna kare kijiye karein sakta sakti sakte chahiye chahie chahta chahti chahte wala wali wale liye lie banana banane banani bana banao banau banaun banaye banayein banaiye banaiyega banado banate banta banti banata do dena de dijiye dikhao dikhaiye dikha batao bataiye batana bata dikhana lao laao
kya kaise kaisa kaun konsa kitna kitne kitni recipe vidhi tarika log logon logo lok members member people persons person family ghar andar sasta saste sasti cheap rupaye rupay rupaiye rupees rupee rs inr budget tak niche neeche bheetar bhitar please plz pls zara jara
jaldi easy asaan aasan khana khane khaane pakana pakane pakaun pakao pakaye nashta nasta din hafte bhar yaar bhaiya na nahi nahin bina lekin dono akele unke iske uska uski aap tum tumhare apne apna apni suggest dena`.split(/\s+/));

// Hindi grocery names (aloo, doodh, chawal...) are product tags in the catalogue, so they need no translation here.
const HIN_EN = { nashta: 'breakfast', nasta: 'breakfast', kilo: 'kg' };
// "ghar mein pyaaz tamatar hai" -> the recipe planner matches English ingredient labels
const PANTRY_EN = { pyaaz: 'onion', pyaz: 'onion', kanda: 'onion', tamatar: 'tomato', aloo: 'potato', alu: 'potato', adrak: 'ginger', lehsun: 'garlic', namak: 'salt', tel: 'oil', haldi: 'turmeric', chini: 'sugar', cheeni: 'sugar', atta: 'atta', chawal: 'rice', dahi: 'curd', doodh: 'milk', ghee: 'ghee', paneer: 'paneer', mirch: 'chilli', dhania: 'coriander', jeera: 'cumin', masala: 'masala', besan: 'besan', maida: 'maida', anda: 'egg', ande: 'egg', matar: 'peas', gajar: 'carrot' };

const SEARCH_VERB = /\b(chahiye|chahie|chahta|chahti|chahte|dikhao|dikhaiye|dikha|batao|bataiye|laao|lao|order|kharidna|khareedna|dhundo|dhoondo|mil(?:ega|egi|ta|jayega)?)\b/;
const COOK_TOKEN = /^(bana(?:na|ne|ni|nee|o|ya|yen|yein|un|iye|iyega|do|ungi|unga|ega|egi|te|ta|ti|ata)?|banau|banaun|banayein|pakana|pakane|pakaun|pakao|pakaye|cook|recipe|vidhi|tarika)$/;
const AFTER_VERB = new Set(['hai', 'hain', 'chahta', 'chahti', 'chahte', 'ho', 'hoon', 'hun', 'tha', 'thi', 'the']);

export function isHinglish(text) {
  if (DEVANAGARI.test(text)) return true;
  const words = text.toLowerCase().match(/[a-z]+/g) || [];
  return words.some((w) => MARKERS.has(w));
}

function devanagari(text) { return text.split(/(\s+)/).map((w) => DEV[w.replace(/[।,.!?]/g, '')] ?? w).join(''); }

// "I want to cook X", "how do I make X?", "recipe for X", "plan X for 4 people under Rs 300"  ->  "X"
const EN_FILLER = new Set(`i we want wanna would like to need plan planning cook make prepare eat have how do does can could should you please recipe recipes for the and of a an some me my give show tell about dish ingredients ingredient items list shopping
under within below budget rs inr rupees people person persons members family servings serving today tonight dinner lunch breakfast something what shall let lets us get suggest buy order find`.split(/\s+/));
export function extractDish(text) {
  const words = (text.match(/[A-Za-zÀ-ÿ'’-]+|\d+/g) || []);
  const kept = [];
  for (const w of words) {
    const lw = w.toLowerCase();
    if (/^\d+$/.test(lw) || EN_FILLER.has(lw)) continue;
    kept.push(w);
  }
  const dish = kept.join(' ').trim();
  return dish.length >= 2 ? dish : null;
}

export function normalizeHinglish(input) {
  const original = String(input || '');
  if (!isHinglish(original)) return { lang: 'en', text: original, dish: extractDish(original), intent: null, notes: [] };
  const lower = devanagari(original).toLowerCase().replace(/₹/g, ' rs ').replace(/[?!।]/g, ' ').replace(/\s+/g, ' ');
  let t = ` ${lower} `; const out = { lang: 'hinglish', original, notes: [] };
  const take = (re) => { const m = t.match(re); if (m) t = t.replace(m[0], ' '); return m; };

  // budget: "300 rupaye mein", "500 ke andar", "rs 400", "budget hai 700"
  let m;
  if ((m = take(new RegExp(`${NUMRE}\\s*(?:rupaye|rupay|rupaiye|rupees|rupee|rs\\.?|inr)\\s*(?:mein|me|main|tak|ke andar|ke under|se kam|ke niche|ke neeche|ka budget|budget)?`))) && /^\d+$/.test(m[1]) && +m[1] >= 20) out.budget = +m[1];
  else if ((m = take(new RegExp(`(\\d{2,6})\\s*(?:ke andar|ke under|se kam|tak|ke niche|ke neeche|ke bheetar|ka budget)`)))) out.budget = +m[1];
  else if ((m = take(/budget\s+(?:hai\s+)?(?:rs\.?\s*)?(\d{2,6})/))) out.budget = +m[1];
  else if ((m = take(/\brs\.?\s*(\d{2,6})/))) out.budget = +m[1];

  // people
  if ((m = take(new RegExp(`${NUMRE}\\s*(?:log|logon|logo|lok|members?|persons?|people|aadmi|jan)\\b(?:\\s*ke\\s*liye)?`)))) out.servings = num(m[1]);
  else if (/\b(?:family|parivar)\b/.test(t)) out.servings = 4;
  else if (/\bakele\b/.test(t)) out.servings = 1;
  else if (/\bdono\b/.test(t)) out.servings = 2;

  // days
  if ((m = take(new RegExp(`${NUMRE}\\s*din\\b(?:\\s*ke|\\s*ka)?`)))) out.days = num(m[1]);
  else if (/\b(?:hafte|haftebhar|hafta|week|saptah)\b/.test(t)) { out.days = 7; t = t.replace(/\b(?:hafte bhar|haftebhar|hafte|hafta|week|saptah)\b/g, ' '); }

  // pantry: "ghar mein pyaaz tamatar hai"
  if ((m = take(/(?:ghar\s+(?:mein|me|main)|paas|pehle se)\s+([a-z ,]+?)\s+(?:hai|hain)\b/))) out.pantry = (m[1].match(/[a-z]+/g) || []).filter((w) => !FILLER.has(w) && w !== 'aur').map((w) => PANTRY_EN[w] || w);

  const diet = /\b(?:vegan)\b/.test(t) ? 'vegan' : /\b(?:shakahari|pure veg|veg only|vegetarian|veg|jain)\b/.test(t) ? 'vegetarian' : null; if (diet) out.diet = diet;
  const cheap = /\b(?:sasta|sasti|saste|sastha|kam daam|kam kimat|kifayati)\b/.test(t);
  const meals = []; if (/\b(?:nashta|nasta|breakfast)\b/.test(t)) meals.push('breakfast'); if (/\b(?:dinner|raat)\b/.test(t)) meals.push('dinner');

  // "banana" is both the verb (to make) and the fruit: it is a verb only at the end or before hai/chahta/...
  const toks = t.match(/[a-z]+/g) || [];
  const verbIdx = new Set(); toks.forEach((w, i) => { if (COOK_TOKEN.test(w) && (w !== 'banana' || i === toks.length - 1 || AFTER_VERB.has(toks[i + 1]))) verbIdx.add(i); });
  const hasCook = verbIdx.size > 0;
  const hasCart = /\b(?:cart|basket|tokri|trolley)\b/.test(t);
  const hasMeal = /\b(?:khana|meal|menu|plan|nashta|nasta|dinner|groceries|saman|samaan|shopping list)\b/.test(t);
  const subRe = /\b(?:ki jagah|ke badle|badle me|badle mein|ke alawa|vikalp|alternative|substitute|replace)\b/;

  const words = (s) => (s.match(/[a-z]+/g) || []);
  const DIETW = new Set(['shakahari', 'pure', 'veg', 'only', 'vegetarian', 'vegan', 'jain']);
  const dishAll = toks.filter((w, i) => !verbIdx.has(i) && (w === 'banana' || (!FILLER.has(w) && !MARKERS.has(w))) && !/^(?:log|rupaye)$/.test(w));
  const dishTokens = diet ? dishAll.filter((w) => !DIETW.has(w)) : dishAll; // searches take the diet as a filter...
  const dishRecipe = dishAll.filter((w) => !['shakahari', 'pure', 'only', 'jain'].includes(w)); // ...but "veg biryani" keeps its "veg"
  const dishR = dishRecipe.join(' ').trim() || null;
  const dish = dishTokens.join(' ').trim() || null;

  let text, intent;
  if (hasCart && /\b(?:sasta|saste|sasti|bachat|bacha|kam|optimi[sz]e|cheaper|alternatives?|save|savings)\b/.test(t)) { intent = 'basket'; text = `find cheaper alternatives to my basket${out.budget ? ` under rs ${out.budget}` : ''}`; }
  else if (out.days && (hasMeal || meals.length || out.budget)) { intent = 'mealplan'; text = `plan ${meals.length ? meals.join(' and ') : 'dinner'} groceries for ${out.servings || 2} people for ${out.days} days${out.budget ? ` under rs ${out.budget}` : ''}${diet ? ` ${diet}` : ''}`; }
  else if (subRe.test(t)) { intent = 'substitute'; const before = t.split(subRe)[0]; const p = words(before).filter((w) => !FILLER.has(w) && !MARKERS.has(w)).map((w) => HIN_EN[w] || w).join(' '); text = `substitute for ${p || dish || 'this product'}`; }
  else if (/\b(?:compare|tulna|vs|versus)\b/.test(t)) { intent = 'compare'; text = `compare ${dishTokens.filter((w) => !/^(?:compare|tulna|vs|versus|aur)$/.test(w)).map((w) => HIN_EN[w] || w).join(' vs ')}`; }
  else if (hasCook && dishR) { intent = 'recipe'; text = `I want to cook ${dishR}${out.servings ? ` for ${out.servings} people` : ''}${out.budget ? ` under rs ${out.budget}` : ''}${diet === 'vegan' ? ' vegan' : ''}`; out.dish = dishR; }
  else if (hasCook) { intent = 'recipe'; text = 'what can I cook'; }
  else if (SEARCH_VERB.test(t) || cheap || dish) {
    intent = 'search'; const q = dishTokens.map((w) => HIN_EN[w] || w).filter((w) => w !== 'kg');
    text = `${cheap ? 'cheapest ' : ''}${diet ? diet + ' ' : ''}${meals.join(' ')} ${q.join(' ')}${out.budget ? ` under rs ${out.budget}` : ''}`.replace(/\s+/g, ' ').trim() || 'help';
  } else { intent = 'help'; text = 'help'; }
  if (!out.dish && intent === 'recipe') out.dish = dishR;
  if (out.pantry?.length && intent === 'recipe') text += `. I already have ${out.pantry.join(', ')}`;
  out.intent = intent; out.text = text.replace(/\s+/g, ' ').trim(); out.dish = out.dish || null;
  out.notes.push(`Understood Hinglish → "${out.text}"`);
  return out;
}

// Short Hinglish replies for the rule-based (no LLM) mode. An LLM answers in the user's own language by itself.
const inr = (n) => `₹${Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
export const hinglishReply = {
  recipe: ({ name, servings, cost, budget, unavailable, src }) =>
    `${name} ${servings} logon ke liye (${src}): poora saman cart mein daalne par ${inr(cost.buyCost)} lagenge, aur recipe mein asli kharch lagbhag ${inr(cost.usedCostEstimate)} hoga.` +
    (budget ? (budget.fitsBuyCost ? ` Ye aapke ${inr(budget.limit)} ke budget mein aa jata hai.` : budget.fitsUsedCost ? ` Poora pack lene par budget se ${inr(budget.buyOverBy)} zyada hai, par jitna recipe mein lagega wo budget mein hai.` : ` Ye aapke ${inr(budget.limit)} ke budget se upar hai.`) : '') +
    (unavailable.length ? ` Ye cheezein yahan nahi milti: ${unavailable.join(', ')}.` : '') + ' Neeche har cheez ka product link aur Add to cart button hai.',
  search: ({ total, names }) => total ? `${total} in-stock product mile. Top: ${names.join(', ')}.` : 'Koi product nahi mila. Budget badha kar ya filter hata kar dekhiye.',
  basket: ({ total, potentialSavings, count }) => `Aapki basket ${inr(total)} ki hai. ${count ? `${count} jagah sasta option mila, bachat ${inr(potentialSavings)} tak. Jab tak aap approve nahi karte kuch nahi badlega.` : 'Abhi isse sasta same-type option nahi mila.'}`,
  help: () => 'Main products dhoondh sakta hoon ("sasta veg snacks 200 rupaye ke andar"), recipe ka poora saman cart mein daal sakta hoon ("mujhe rajma chawal banana hai"), meal plan, basket ki bachat, substitute aur comparison bhi.',
};

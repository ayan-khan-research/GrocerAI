import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, recent } from '../api.js';
import { useApp } from '../context.jsx';
import { ProductCard, Spinner, ErrorBox, Img } from '../components.jsx';

// One representative product picture per category tile.
const CAT_PHOTO = {
  fruits: 'royal-gala-apples', vegetables: 'fresh-tomatoes', dairy: 'toned-milk-1-l', snacks: 'roasted-chana', beverages: 'orange-juice-1-l', staples: 'basmati-rice-1-kg', 'personal-care': 'herbal-shampoo', household: 'dishwash-liquid-750-ml',
  pulses: 'rajma-red-kidney-beans-500-g', 'rice-flours': 'besan-gram-flour-500-g', spices: 'garam-masala-100-g', 'oils-ghee': 'pure-cow-ghee-500-ml', pickles: 'mango-pickle-aam-ka-achar-400-g',
  'namkeen-sweets': 'kaju-katli-250-g', 'dry-fruits': 'almonds-badam-250-g', 'ready-mixes': 'idli-mix-500-g', bakery: 'sandwich-bread-400-g',
};
const COLLAGE = ['masala-chai-tea-250-g', 'pure-cow-ghee-500-ml', 'fresh-tomatoes', 'rajma-red-kidney-beans-500-g'];
const PROMPTS = ['mujhe rajma chawal banana hai', 'paneer butter masala, 4 logon ke liye', 'sasta nashta dikhao', 'I want to cook dal makhani'];
const TONIGHT = ['rajma-chawal', 'paneer-butter-masala', 'dal-makhani', 'chole-masala', 'masala-dosa', 'pav-bhaji', 'kanda-poha', 'veg-biryani'];

export default function Home() {
  const { user, cart } = useApp(); const nav = useNavigate();
  const [cats, setCats] = useState([]); const [rec, setRec] = useState(null); const [deals, setDeals] = useState([]); const [dishes, setDishes] = useState([]); const [stats, setStats] = useState(null); const [err, setErr] = useState(''); const [text, setText] = useState('');
  useEffect(() => { (async () => {
    try {
      const [c, d, r, all, rc] = await Promise.all([api('/categories'), api('/products', { query: { sort: 'discount', inStock: 'true', minDiscount: 10 } }), api('/ai/recommend', { method: 'POST', body: { viewed: recent.get(), limit: 8 } }), api('/products', { query: { inStock: 'true' } }), api('/ai/recipes')]);
      setCats(c.categories); setDeals(d.products.slice(0, 4)); setRec(r); setStats({ items: all.total, recipes: rc.recipes.length, cats: c.categories.length });
      setDishes(TONIGHT.map((s) => rc.recipes.find((x) => x.slug === s)).filter(Boolean));
    } catch (e) { setErr(e.message); }
  })(); }, [user, cart.count]);
  const ask = (e) => { e.preventDefault(); if (text.trim()) nav(`/copilot?ask=${encodeURIComponent(text.trim())}`); };
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="badge hero-badge">🇮🇳 Apni kirana, smart tareeke se</span>
          <h1 style={{ marginTop: 12 }}>Aaj kya banana hai?<br /><span className="hl">We'll fetch every ingredient.</span></h1>
          <p>Tell the AI Copilot a dish in English, Hindi or Hinglish. It finds each item in the store, adds up the cost and gives you a <b>direct link</b> to every product.</p>
          <form className="nl" onSubmit={ask} role="search"><label className="sr" htmlFor="nl">Describe what you want to cook or buy</label><input id="nl" value={text} onChange={(e) => setText(e.target.value)} placeholder={'Try: "mujhe rajma chawal banana hai"'} /><button className="btn primary">Ask Copilot</button></form>
          <div className="row prompts">{PROMPTS.map((p) => <Link key={p} className="pchip" to={`/copilot?ask=${encodeURIComponent(p)}`}>{p}</Link>)}</div>
          <div className="row" style={{ marginTop: 14 }}><Link className="btn" to="/shop">🛒 Shop all</Link><Link className="btn" to="/recipes">🍳 Recipe to cart</Link><Link className="btn" to="/optimizer">⚖️ Optimize my basket</Link></div>
        </div>
        <div className="collage" aria-hidden>{COLLAGE.map((s) => <figure key={s}><Img src={`/images/products/${s}.svg`} alt="" /></figure>)}</div>
      </section>
      {stats && <div className="stats" role="list"><div role="listitem"><b>{stats.items}+</b><span>grocery items in stock</span></div><div role="listitem"><b>{stats.cats}</b><span>kirana categories</span></div><div role="listitem"><b>{stats.recipes}</b><span>ready recipes</span></div><div role="listitem"><b>Hinglish</b><span>chat understood</span></div></div>}
      {err && <ErrorBox error={err} />}
      <h2>Shop by category</h2>
      <div className="cats">{cats.map((c) => <Link key={c.slug} className="cat photo" to={`/shop?categories=${c.slug}`}><Img src={`/images/products/${CAT_PHOTO[c.slug] || '_fallback'}.svg`} alt="" /><b>{c.name}</b></Link>)}</div>
      {dishes.length > 0 && <>
        <div className="row between" style={{ margin: '30px 0 10px' }}><div><h2 style={{ margin: 0 }}>Cook something tonight</h2><span className="muted small">Tap a dish: every ingredient, the cost and a link to each product.</span></div><Link className="btn sm" to="/recipes">All {stats?.recipes} recipes →</Link></div>
        <div className="dishes">{dishes.map((r) => <Link key={r.slug} className="dish" to={`/recipes?dish=${r.slug}`}><div className="mosaic">{[0, 1, 2].map((i) => r.thumbs[i] ? <Img key={i} src={r.thumbs[i]} alt="" /> : <div key={i} />)}</div><div className="info"><h3>{r.name}</h3><span className="muted small">{r.minutes} min · serves {r.servings}</span></div></Link>)}</div>
      </>}
      <div className="row between" style={{ margin: '30px 0 10px' }}><div><h2 style={{ margin: 0 }}>{rec?.strategy === 'personalised' ? 'Picked for you' : rec?.strategy === 'session' ? 'Based on your cart & browsing' : 'Popular right now'}</h2><span className="muted small">{rec ? rec.method : ''}</span></div></div>
      {!rec && !err ? <Spinner /> : <div className="grid">{rec?.recommendations.map((r) => <ProductCard key={r.product.id} p={r.product} reasons={r.reasons} />)}</div>}
      {deals.length > 0 && <><h2 style={{ marginTop: 30 }}>Best discounts today</h2><div className="grid">{deals.map((p) => <ProductCard key={p.id} p={p} />)}</div></>}
    </>
  );
}

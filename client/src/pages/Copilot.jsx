import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, inr } from '../api.js';
import { useApp } from '../context.jsx';
import { ProductCard, PlanCard } from '../components.jsx';

const IDEAS = ['mujhe rajma chawal banana hai 4 logon ke liye', 'paneer butter masala banana hai, 300 rupaye mein', 'sasta veg snacks 200 rupaye ke andar dikhao', 'I want to cook dal makhani', 'Plan breakfast and dinner for 3 days under ₹700', 'Compare rolled oats and corn flakes', 'chole kaise banate hain?', 'mere cart ko sasta karo'];

// Minimal safe markdown: **bold**, [text](/product/slug) links to products, "- " bullets, line breaks (React nodes only, never raw HTML).
function Md({ text }) {
  const inline = (t) => t.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\/product\/[a-z0-9-]+\))/g).map((x, i) => {
    if (x.startsWith('**') && x.endsWith('**')) return <b key={i}>{x.slice(2, -2)}</b>;
    const m = x.match(/^\[([^\]]+)\]\((\/product\/[a-z0-9-]+)\)$/); // only internal product links are ever turned into links
    return m ? <Link key={i} to={m[2]} className="plink">{m[1]}</Link> : x;
  });
  const blocks = []; let list = [];
  const flush = () => { if (list.length) { blocks.push(<ul key={blocks.length} style={{ margin: '6px 0', paddingLeft: 20 }}>{list.map((l, i) => <li key={i}>{inline(l)}</li>)}</ul>); list = []; } };
  String(text).split('\n').forEach((line) => { const m = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)/); if (m) list.push(m[1]); else { flush(); if (line.trim()) blocks.push(<p key={blocks.length} style={{ margin: '4px 0' }}>{inline(line)}</p>); } });
  flush(); return <>{blocks}</>;
}

function Cards({ c, send }) {
  c = { ...c, send };
  const { changeCart, toast } = useApp();
  if (c.products) return <div className="grid" style={{ marginTop: 8 }}>{c.products.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}</div>;
  if (c.ideas) return <div className="row" style={{ marginTop: 8 }}>{c.ideas.map((r) => <button key={r.slug} className="pill" onClick={() => c.send(`plan ${r.name}`)}>{r.name} · {r.minutes} min</button>)}</div>;
  if (c.compare) return <div className="scroll"><table className="table"><thead><tr><th></th>{c.compare.map((p) => <th key={p.id}>{p.name}</th>)}</tr></thead><tbody>
    {[['Price', (p) => inr(p.price)], ['Unit price', (p) => `${inr(p.unitPrice)} ${p.unitLabel}`], ['Rating', (p) => `★ ${p.rating}`], ['Protein /100', (p) => p.nutrition ? `${p.nutrition.protein} g` : 'no data'], ['Sugar /100', (p) => p.nutrition ? `${p.nutrition.sugar} g` : 'no data']].map(([l, f]) => <tr key={l}><th>{l}</th>{c.compare.map((p) => <td key={p.id}>{f(p)}</td>)}</tr>)}</tbody></table></div>;
  if (c.substitutes) return <div className="grid" style={{ marginTop: 8 }}>{c.substitutes.substitutes.map((s) => <ProductCard key={s.product.id} p={s.product} reasons={s.reasons} />)}</div>;
  if (c.recipe) return <PlanCard title={`${c.recipe.recipe.name} · ${c.recipe.servings} servings`} badge={c.recipe.recipe.source} lines={c.recipe.lines} cost={c.recipe.cost} budget={c.recipe.budget} steps={c.recipe.recipe.steps} disclaimer={c.recipe.disclaimer} />;
  if (c.mealplan) return <PlanCard title={`${c.mealplan.days}-day plan for ${c.mealplan.servings}`} lines={c.mealplan.lines} cost={{ usedCostEstimate: null }} budget={c.mealplan.budget != null ? { limit: c.mealplan.budget, fitsBuyCost: c.mealplan.fitsBudget, buyOverBy: Math.max(0, c.mealplan.buyCost - c.mealplan.budget), fitsUsedCost: false } : null} disclaimer={c.mealplan.disclaimer} />;
  if (c.optimizer) return <p className="small">{c.optimizer.suggestions.map((s) => <span key={s.id} className="badge green" style={{ marginRight: 6 }}>{s.fromName} → {s.toProduct.name}: save {inr(s.saving)}</span>)} <a href="/optimizer">Review & approve in the Optimizer →</a></p>;
  return null;
}

export default function Copilot() {
  const HELLO = { role: 'bot', text: "Namaste! 🙏 I'm your GrocerAI copilot. Ask in **English, Hindi or Hinglish**, e.g. “mujhe rajma chawal banana hai”. I find every ingredient in the store, show the cost and give you a **direct link** to each product." };
  const [msgs, setMsgs] = useState([HELLO]); const [sp] = useSearchParams(); const asked = useRef(false);
  const [text, setText] = useState(''); const [busy, setBusy] = useState(false); const [status, setStatus] = useState(null); const end = useRef();
  useEffect(() => { api('/ai/status').then(setStatus).catch(() => {}); }, []);
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [msgs, busy]);
  const send = async (m) => {
    if (!m.trim() || busy) return; setMsgs((x) => [...x, { role: 'user', text: m }]); setText(''); setBusy(true);
    try { const history = msgs.filter((x) => x.text).slice(-6).map((x) => ({ role: x.role, text: String(x.text).slice(0, 500) })); const r = await api('/ai/chat', { method: 'POST', body: { message: m, history } }); setMsgs((x) => [...x, { role: 'bot', ...r, text: r.reply }]); }
    catch (e) { setMsgs((x) => [...x, { role: 'bot', text: `Sorry, that failed: ${e.message}` }]); } finally { setBusy(false); }
  };
  useEffect(() => { const a = sp.get('ask'); if (a && !asked.current) { asked.current = true; send(a); } }, []); // eslint-disable-line  (home page quick prompts: /copilot?ask=...)
  return (
    <div style={{ marginTop: 16 }}>
      <div className="row between"><h1>AI Shopping Copilot</h1><button className="btn sm" onClick={() => setMsgs([HELLO])}>New chat</button>{status && <span className={`badge ${status.llm ? 'green' : 'amber'}`} title={status.note}>{status.llm ? `AI connected · ${status.llm}` : 'Built-in mode · connect an LLM for full power'}</span>}</div>
      {status && !status.llm && <div className="banner small" style={{ margin: '8px 0' }}>🚀 <b>Recommended: connect an LLM.</b> Right now I understand Hinglish and cook from <b>87 built-in recipes</b>. With an LLM I can chat about <b>anything</b>, plan <b>any dish</b> and answer in your language, while prices, stock and links still come from this store. Stop the app and run <code>npm run setup</code> (2 minutes, free Groq or Gemini key).</div>}
      <div className="card chat">
        <div className="msgs" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i}><div className={`msg ${m.role}`}>{m.role === 'bot' && <span className="avatar" aria-hidden>🥬</span>}<div className="bubble"><Md text={m.text} /></div></div>
              {m.role === 'bot' && m.cards && <Cards c={m.cards} send={send} />}
              {m.role === 'bot' && m.tools?.length > 0 && <details className="small muted" style={{ marginLeft: 6 }}><summary>Tools used · {m.source}</summary>{m.tools.map((t) => <div key={t.name}>🔧 {t.name} → {t.result}</div>)}{m.assumptions?.map((a) => <div key={a}>ℹ️ {a}</div>)}{m.note && <div>⚠️ {m.note}</div>}<div>{m.limits}</div></details>}
            </div>))}
          {busy && <div className="msg bot"><span className="avatar" aria-hidden>🥬</span><div className="bubble"><span className="dots"><i /><i /><i /></span></div></div>}<div ref={end} />
        </div>
        <div className="row ideas" style={{ margin: '8px 0' }}><span className="muted small">Try:</span>{IDEAS.slice(0, 6).map((s) => <button key={s} className="btn sm" onClick={() => send(s)}>{s.length > 46 ? s.slice(0, 44) + '…' : s}</button>)}</div>
        <form className="row" onSubmit={(e) => { e.preventDefault(); send(text); }}><label className="sr" htmlFor="cq">Message</label><input id="cq" className="grow" maxLength={500} value={text} onChange={(e) => setText(e.target.value)} placeholder="Poochiye: “mujhe dal makhani banana hai” · or ask in English…" /><button className="btn primary" disabled={busy}>Send</button></form>
      </div>
    </div>
  );
}

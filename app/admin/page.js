'use client';
import { useEffect, useState } from 'react';
const blank = { name: '', developer: '', category: 'apps', section: 'suggested', rating: 4.0, icon_url: '', store_url: '', repo_url: '', description: '', published: true };
const call = (body) => fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(async r => ({ ok: r.ok, ...(await r.json()) }));
export default function Admin() {
  const [apps, setApps] = useState(null), [pw, setPw] = useState(''), [msg, setMsg] = useState(''), [f, setF] = useState(blank);
  const load = async () => { const r = await fetch('/api/admin'); if (r.ok) setApps(await r.json()); else setApps(null); };
  useEffect(() => { load(); }, []);
  const login = async (e) => { e.preventDefault(); const r = await call({ action: 'login', password: pw }); if (r.ok) { setPw(''); setMsg(''); load(); } else setMsg(r.error); };
  const save = async (e) => { e.preventDefault(); const r = await call({ action: 'save', app: f }); if (r.ok) { setF(blank); setMsg('Saved'); load(); } else setMsg(r.error); };
  const del = async (id) => { if (confirm('Delete this app?')) { await call({ action: 'delete', id }); load(); } };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  if (!apps) return (<form className="adm" onSubmit={login}><h2>KAP Playstore admin</h2>
    <input type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="Admin password" autoFocus />
    <button className="btn">Sign in</button><p>{msg}</p></form>);
  return (<div className="adm"><h2>Manage apps</h2>
    <form onSubmit={save}>
      <input placeholder="Name" value={f.name} onChange={set('name')} required />
      <input placeholder="Developer" value={f.developer || ''} onChange={set('developer')} />
      <select value={f.category} onChange={set('category')}>{['apps', 'games', 'movies', 'books'].map(c => <option key={c}>{c}</option>)}</select>
      <select value={f.section} onChange={set('section')}>{['featured', 'suggested', 'top'].map(c => <option key={c}>{c}</option>)}</select>
      <input type="number" step="0.1" min="0" max="5" value={f.rating} onChange={set('rating')} />
      <input placeholder="Icon image URL" value={f.icon_url || ''} onChange={set('icon_url')} />
      <input placeholder="APK download / GitHub Release URL (public)" value={f.store_url || ''} onChange={set('store_url')} />
      <input placeholder="GitHub source repository URL (admin only)" value={f.repo_url || ''} onChange={set('repo_url')} />
      <textarea placeholder="Description" value={f.description || ''} onChange={set('description')} />
      <label><input type="checkbox" checked={f.published} onChange={set('published')} style={{ width: 'auto' }} /> Published</label><br />
      <button className="btn">{f.id ? 'Update app' : 'Add app'}</button> {f.id && <button type="button" className="btn alt" onClick={() => setF(blank)}>Cancel</button>}
      <p>{msg}</p></form>
    {apps.map(a => (<div className="item" key={a.id}><span>{a.name} <small>({a.category}{a.published ? '' : ', hidden'} · {Number(a.download_count || 0).toLocaleString()} downloads)</small></span>
      <span><button className="btn alt" onClick={() => setF(a)}>Edit</button> <button className="btn del" onClick={() => del(a.id)}>Delete</button></span></div>))}
    <p><button className="btn alt" onClick={async () => { await call({ action: 'logout' }); setApps(null); }}>Sign out</button></p></div>);
}

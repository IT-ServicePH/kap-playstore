'use client';
import { useEffect, useState } from 'react';
const blank = { name: '', developer: '', category: 'apps', section: 'suggested', rating: 4.0, icon_url: '', store_url: '', website_url: '', repo_url: '', description: '', published: true };
const call = (body) => fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(async r => ({ ok: r.ok, ...(await r.json()) }));
export default function Admin() {
  const [payload, setPayload] = useState(null), [pw, setPw] = useState(''), [msg, setMsg] = useState(''), [f, setF] = useState(blank);
  const apps = payload?.apps || [];
  const events = payload?.download_events || [];
  const load = async () => { const r = await fetch('/api/admin'); if (r.ok) setPayload(await r.json()); else setPayload(null); };
  useEffect(() => { load(); }, []);
  const login = async (e) => { e.preventDefault(); const r = await call({ action: 'login', password: pw }); if (r.ok) { setPw(''); setMsg(''); load(); } else setMsg(r.error); };
  const save = async (e) => { e.preventDefault(); const r = await call({ action: 'save', app: f }); if (r.ok) { setF(blank); setMsg('Saved'); load(); } else setMsg(r.error); };
  const del = async (id) => { if (confirm('Delete this app?')) { await call({ action: 'delete', id }); load(); } };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  if (!payload) return (<form className="adm" onSubmit={login}><h2>KAP Playstore admin</h2>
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
      <input type="url" placeholder="Website URL (https://...)" value={f.website_url || ''} onChange={set('website_url')} />
      <input placeholder="GitHub source repository URL (admin only)" value={f.repo_url || ''} onChange={set('repo_url')} />
      <textarea placeholder="Description" value={f.description || ''} onChange={set('description')} />
      <label><input type="checkbox" checked={f.published} onChange={set('published')} style={{ width: 'auto' }} /> Published / visible in store</label><br />
      <button className="btn">{f.id ? 'Update app' : 'Add app'}</button> {f.id && <button type="button" className="btn alt" onClick={() => setF(blank)}>Cancel</button>}
      <p>{msg}</p></form>
    <h2>Download analytics</h2>
    <p>Device and browser details from the latest 250 download-button clicks. Exact phone model depends on browser support.</p>
    <div className="item"><b>App</b><b>Total clicks</b></div>
    {apps.map(a => (<div className="item" key={a.id}><span>{a.name}</span><b>{Number(a.download_count || 0).toLocaleString()}</b></div>))}
    <h3>Recent download activity</h3>
    <div className="download-events">
      {events.length ? events.map(event => (<div className="item download-event" key={event.id}>
        <span><b>{event.app_name}</b><small>{event.device_model || 'Unknown device'} · {event.device_type || 'Unknown type'}</small><small>{event.os_name || 'Unknown OS'} {event.os_version || ''} · {event.browser_name || 'Unknown browser'}</small></span>
        <small>{event.clicked_at ? new Date(event.clicked_at).toLocaleString() : 'Unknown time'}</small>
      </div>)) : <p>No download activity recorded yet.</p>}
    </div>
    <h2>App management</h2>
    {apps.map(a => (<div className="item" key={a.id}><span>{a.name} <small>({a.category}{a.published ? '' : ', hidden'} · {Number(a.download_count || 0).toLocaleString()} downloads)</small></span>
      <span><button className="btn alt" onClick={() => setF({ ...blank, ...a })}>Edit</button> <button className="btn del" onClick={() => del(a.id)}>Delete</button></span></div>))}
    <p><button className="btn alt" onClick={async () => { await call({ action: 'logout' }); setPayload(null); }}>Sign out</button></p></div>);
}

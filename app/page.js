import { supabase } from '../lib/supabase';
export const dynamic = 'force-dynamic';
const TABS = [['all', 'Home'], ['games', 'Games'], ['movies', 'Movies & TV'], ['books', 'Books']];
const SECTIONS = [['featured', 'Previously installed apps'], ['suggested', 'Suggested for you'], ['top', 'Top charts']];
export default async function Home({ searchParams }) {
  const cat = TABS.some(t => t[0] === searchParams.cat) ? searchParams.cat : 'all';
  const q = (searchParams.q || '').replace(/[%,()]/g, '').slice(0, 60);
  let query = supabase.from('apps').select('*').eq('published', true).order('rating', { ascending: false });
  if (cat !== 'all') query = query.eq('category', cat);
  if (q) query = query.ilike('name', `%${q}%`);
  const { data } = await query;
  const apps = data || [];
  return (<>
    <header>KAP PLAYSTORE</header>
    <div className="top">
      <form className="search"><input name="q" defaultValue={q} placeholder="Search apps & games" />{cat !== 'all' && <input type="hidden" name="cat" value={cat} />}</form>
      <nav className="tabs">{TABS.map(([k, l]) => <a key={k} className={k === cat ? 'on' : ''} href={k === 'all' ? '/' : `/?cat=${k}`}>{l}</a>)}</nav>
    </div>
    {apps.length === 0 && <p className="empty">No apps found. Try another search or category.</p>}
    {SECTIONS.map(([k, title]) => { const list = apps.filter(a => a.section === k); if (!list.length) return null;
      return (<section className="card" key={k}><h2>{title}</h2><div className="row">{list.map(a => (
        <a className="app" key={a.id} href={a.store_url || '#'} target="_blank" rel="noopener noreferrer">
          <div className="ico" style={a.icon_url ? { backgroundImage: `url(${a.icon_url})` } : {}}>{!a.icon_url && a.name[0]}</div>
          <b>{a.name}</b><small>{Number(a.rating).toFixed(1)} ★</small></a>))}</div></section>); })}
  </>);
}

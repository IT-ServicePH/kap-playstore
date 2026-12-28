import { supabase } from '../lib/supabase';
import { getAppPresentation, slugify } from '../lib/app-details';

export const dynamic = 'force-dynamic';

const TABS = [
  ['all', 'Home'],
  ['apps', 'Apps'],
  ['finance', 'Finance'],
  ['games', 'Games'],
  ['movies', 'Movies & TV'],
  ['books', 'Books'],
];
const SECTIONS = [['featured', 'Previously installed apps'], ['suggested', 'Suggested for you'], ['top', 'Top charts']];
const PAYLINKS = {
  id: 'gcash-paylinks',
  name: 'GCash Paylinks',
  developer: 'KAP / GCash Paylinks',
  category: 'finance',
  section: 'suggested',
  rating: 0,
  icon_url: '',
  store_url: '/apps/gcash-paylinks',
  description: 'GCash Paylinks makes it easy to access and manage your GCash payment links through a convenient web-based application. Open the app directly or install it on your Android device for quick access.',
};

export default async function Home({ searchParams }) {
  const params = searchParams || {};
  const cat = TABS.some(t => t[0] === params.cat) ? params.cat : 'all';
  const q = (params.q || '').replace(/[%,()]/g, '').slice(0, 60);
  let query = supabase.from('apps').select('*').eq('published', true).order('rating', { ascending: false });

  if (cat === 'finance') {
    query = null;
  } else if (cat !== 'all') {
    query = query.eq('category', cat);
  }
  if (query && q) query = query.ilike('name', `%${q}%`);
  const { data } = query ? await query : { data: [] };
  const apps = data || [];
  const showPaylinks = (cat === 'all' || cat === 'finance') &&
    (!q || PAYLINKS.name.toLowerCase().includes(q.toLowerCase()) ||
      'finance utilities progressive web app pwa'.includes(q.toLowerCase()));
  if (showPaylinks) apps.push(PAYLINKS);

  return (<>
    <header>KAP PLAYSTORE</header>
    <div className="top">
      <form className="search">
        <input name="q" defaultValue={q} placeholder="Search apps & games" aria-label="Search apps and games" />
        {cat !== 'all' && <input type="hidden" name="cat" value={cat} />}
      </form>
      <nav className="tabs" aria-label="App categories">
        {TABS.map(([k, l]) => <a key={k} className={k === cat ? 'on' : ''} href={k === 'all' ? '/' : `/?cat=${k}`}>{l}</a>)}
      </nav>
    </div>
    {apps.length === 0 && <p className="empty">No apps found. Try another search or category.</p>}
    {SECTIONS.map(([k, title]) => {
      const list = apps.filter(a => a.section === k);
      if (!list.length) return null;
      return (<section className="card" key={k}>
        <h2>{title}</h2>
        <div className="row">
          {list.map(a => {
            const isPaylinks = a.id === 'gcash-paylinks';
            if (isPaylinks) {
              return <div className="app app-paylinks" key={a.id}>
                <a className="app-main" href="/apps/gcash-paylinks">
                  <div className="ico paylinks-ico" aria-label="GCash Paylinks app icon"><span>₱</span></div>
                  <b>{a.name}</b>
                  <small>Finance · PWA</small>
                </a>
                <div className="app-pwa-actions">
                  <a className="pwa-open" href="https://gcash-paylinks.vercel.app/" target="_blank" rel="noopener noreferrer">Open PWA ↗</a>
                  <a className="pwa-install" href="/apps/gcash-paylinks">Install PWA</a>
                </div>
              </div>;
            }
            return <a className="app" key={a.id} href={`/apps/${slugify(a.name)}`}>
              <div className="ico" style={a.icon_url ? { backgroundImage: `url(${a.icon_url})` } : {}} aria-label={`${a.name} app icon`}>{!a.icon_url && getAppPresentation(a).icon}</div>
              <b>{a.name}</b>
              <small>{`${Number(a.rating).toFixed(1)} ★`}</small>
            </a>;
          })}
        </div>
      </section>);
    })}
  </>);
}

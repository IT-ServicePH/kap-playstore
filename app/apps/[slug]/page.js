import { notFound } from 'next/navigation';
import { supabase } from '../../../lib/supabase';
import { getAppPresentation, slugify } from '../../../lib/app-details';
import AppDetailActions from './app-detail-actions';

export const dynamic = 'force-dynamic';

async function findApp(slug) {
  const { data } = await supabase.from('apps').select('*').eq('published', true);
  return (data || []).find((app) => slugify(app.name) === slug) || null;
}

export async function generateMetadata({ params }) {
  const app = await findApp(params.slug);
  if (!app) return { title: 'App not found – MVP PlayStore' };
  return {
    title: app.name + ' – MVP PlayStore',
    description: app.description || 'App details, features and Android APK release.',
    openGraph: { title: app.name + ' | MVP PlayStore', description: app.description || 'Explore this app on MVP PlayStore.', type: 'website' },
  };
}

export default async function AppDetailsPage({ params }) {
  const app = await findApp(params.slug);
  if (!app) notFound();

  const presentation = getAppPresentation(app);
  const releaseUrl = typeof app.store_url === 'string' && /^https?:\/\//i.test(app.store_url) ? app.store_url : '';
  const websiteUrl = typeof app.website_url === 'string' && /^https?:\/\//i.test(app.website_url) ? app.website_url : '';
  const isGithubRelease = releaseUrl.includes('github.com') || releaseUrl.includes('githubusercontent.com');

  return <main className="app-detail catalog-detail">
    <a className="back-link" href="/">← MVP PlayStore</a>
    <div className="detail-head">
      <div className={'detail-icon detail-icon-' + presentation.accent + (app.icon_url ? ' detail-icon-image' : '')} style={app.icon_url ? { backgroundImage: `url(${app.icon_url})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}} aria-label={`${app.name} app icon`}>{!app.icon_url && presentation.icon}</div>
      <div className="detail-title">
        <h1>{app.name}</h1>
        <p>{app.developer || 'MVP PlayStore Developer'}</p>
        <p>{String(app.category || 'apps').replace(/^./, c => c.toUpperCase())} · {Number(app.rating || 0).toFixed(1)} ★</p>
        <span className="release-badge">{releaseUrl ? 'Android release available' : 'Release link coming soon'}</span>
      </div>
    </div>

    <AppDetailActions appId={app.id} appName={app.name} downloadUrl={releaseUrl} websiteUrl={websiteUrl} />

    <section className="detail-section">
      <h2>App preview</h2>
      <div className={'catalog-preview preview-' + presentation.accent}>
        <div className="catalog-preview-top">
          <span className="catalog-preview-icon">{presentation.icon}</span>
          <div><strong>{app.name}</strong><small>{presentation.previewHeading}</small></div>
          <span className="preview-dots">•••</span>
        </div>
        <div className="catalog-preview-content">
          <span className="preview-eyebrow">YOUR SPACE</span>
          <strong>{presentation.previewHeading}</strong>
          <div className="preview-list">
            {presentation.previewItems.map((item, index) => <div className="preview-list-item" key={item}><span>{String(index + 1).padStart(2, '0')}</span><b>{item}</b><i>›</i></div>)}
          </div>
        </div>
      </div>
      <p className="preview-note">Illustrative preview of the app experience.</p>
    </section>

    <section className="detail-section">
      <h2>About this app</h2>
      <p>{app.description || presentation.tagline}</p>
      <p className="detail-tagline">{presentation.tagline}</p>
    </section>

    <section className="detail-section">
      <h2>Features</h2>
      <ul className="feature-list">
        {presentation.features.map((feature) => <li key={feature}><span>✓</span>{feature}</li>)}
      </ul>
    </section>

    <section className="detail-section">
      <h2>App information</h2>
      <div className="info-grid">
        <div><small>Developer</small><b>{app.developer || 'MVP PlayStore'}</b></div>
        <div><small>Category</small><b>{String(app.category || 'apps').replace(/^./, c => c.toUpperCase())}</b></div>
        <div><small>Rating</small><b>{Number(app.rating || 0).toFixed(1)} / 5</b></div>
        <div><small>Platform</small><b>Android</b></div>
        <div><small>Release</small><b>{releaseUrl ? (isGithubRelease ? 'GitHub Release' : 'APK download link') : 'Not provided yet'}</b></div>
        <div><small>Website</small><b>{websiteUrl ? 'Available' : 'Coming soon'}</b></div>
        <div><small>Publisher</small><b>MVP PlayStore listing</b></div>
      </div>
    </section>
    <p className="catalog-disclaimer">App descriptions and previews are provided for catalog information. Always review the publisher and release details before installing an APK.</p>
  </main>;
}

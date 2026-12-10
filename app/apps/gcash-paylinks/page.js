import AppActions from './app-actions';

export const metadata = {
  title: 'GCash Paylinks – KAP Playstore',
  description: 'Open or install GCash Paylinks, a convenient web-based PWA for accessing and managing your GCash payment links.',
  alternates: { canonical: 'https://kap-playstore-v3.vercel.app/apps/gcash-paylinks' },
  openGraph: {
    title: 'GCash Paylinks | KAP Playstore',
    description: 'Access GCash Paylinks on the web or install it as a PWA.',
    url: 'https://kap-playstore-v3.vercel.app/apps/gcash-paylinks',
    type: 'website',
  },
};

export default function GCashPaylinksDetails() {
  return <main className="app-detail">
    <a href="/" style={{ color: 'var(--g)', textDecoration: 'none', fontSize: 14 }}>← KAP Playstore</a>
    <div className="detail-head">
      <div className="detail-icon" aria-label="GCash Paylinks icon">₱</div>
      <div>
        <h1>GCash Paylinks</h1>
        <p>KAP / GCash Paylinks</p>
        <p>Finance / Utilities</p>
        <p><span className="pwa-badge">↗ Progressive Web App</span></p>
      </div>
    </div>
    <AppActions />
    <section className="detail-section">
      <h2>App preview</h2>
      <div className="preview-panel" role="img" aria-label="Illustrative preview of the GCash Paylinks web app">
        <div className="preview-screen">
          <div className="preview-logo">₱</div>
          <strong>GCash Paylinks</strong>
          <small>Payment links, made accessible</small>
          <div className="preview-link">Your payment links</div>
        </div>
      </div>
      <p style={{ fontSize: 11, color: 'var(--mu)', marginTop: 7 }}>Illustrative app preview.</p>
    </section>
    <section className="detail-section">
      <h2>About this app</h2>
      <p>GCash Paylinks makes it easy to access and manage your GCash payment links through a convenient web-based application. Open the app directly or install it on your Android device for quick access.</p>
    </section>
    <section className="detail-section">
      <h2>App information</h2>
      <p><b>Category:</b> Finance / Utilities</p>
      <p><b>Platform:</b> Progressive Web App (PWA)</p>
      <p><b>Installation:</b> Web-based PWA</p>
      <p><b>Availability:</b> Online</p>
      <p><b>Developer:</b> KAP / GCash Paylinks</p>
      <p><b>App URL:</b> <a className="app-url" href="https://gcash-paylinks.vercel.app/" target="_blank" rel="noopener noreferrer">https://gcash-paylinks.vercel.app/</a></p>
    </section>
    <p style={{ fontSize: 12, color: 'var(--mu)', lineHeight: 1.5 }}>GCash Paylinks is listed as an independent web application. This listing does not imply that it is an official GCash product or that it is affiliated with or endorsed by GCash.</p>
  </main>;
}

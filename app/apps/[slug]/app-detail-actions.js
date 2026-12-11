'use client';

export default function AppDetailActions({ appId, appName, downloadUrl, websiteUrl }) {
  async function shareApp() {
    const data = { title: appName + ' – KAP Playstore', text: 'View ' + appName + ' on KAP Playstore', url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(data.url);
        alert('App page link copied.');
      } else window.prompt('Copy this app page link:', data.url);
    } catch (error) {
      if (error?.name !== 'AbortError') window.prompt('Copy this app page link:', data.url);
    }
  }

  return <>
    <div className="detail-actions catalog-actions">
      {downloadUrl
        ? <a className="primary-action" href={`/api/download/${encodeURIComponent(appId)}`} rel="noopener noreferrer">Download APK ↗</a>
        : <span className="primary-action action-disabled" aria-disabled="true">APK link unavailable</span>}
      {websiteUrl
        ? <a className="website-action" href={websiteUrl} target="_blank" rel="noopener noreferrer">🌐 Visit Website ↗</a>
        : <span className="website-action action-disabled" aria-disabled="true">🌐 Website coming soon</span>}
      <button className="secondary-action" type="button" onClick={shareApp}>Share app ↗</button>
    </div>
    {downloadUrl && <p className="download-privacy-note">When you click Download APK, we record the available device model, device type, operating system, browser, app name, and click time for download analytics. Exact model details may not be available on every device.</p>}
  </>;
}

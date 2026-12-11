'use client';

import { useState } from 'react';

const APP_URL = 'https://gcash-paylinks.vercel.app/';
const APP_NAME = 'GCash Paylinks';
const APP_DESCRIPTION = 'GCash Paylinks makes it easy to access and manage your GCash payment links through a convenient web-based application. Open the app directly or install it on your Android device for quick access.';

export default function AppActions() {
  const [showHelp, setShowHelp] = useState(false);
  const [notice, setNotice] = useState('');

  async function shareApp() {
    const shareData = { title: APP_NAME, text: APP_DESCRIPTION, url: APP_URL };
    try {
      if (navigator.share && (!navigator.canShare || navigator.canShare(shareData))) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(APP_URL);
        setNotice('App link copied. You can now share it.');
      } else {
        window.prompt('Copy the app link:', APP_URL);
      }
    } catch (error) {
      if (error?.name !== 'AbortError') setNotice('Unable to share automatically. Copy the app link below.');
    }
  }

  function installApp() {
    // A site cannot invoke another origin's beforeinstallprompt event.
    // Open the PWA itself so its own browser origin can offer installation.
    window.open(APP_URL, '_blank', 'noopener,noreferrer');
    setShowHelp(true);
  }

  return <>
    <div className="detail-actions">
      <a className="primary-action" href={APP_URL} target="_blank" rel="noopener noreferrer">Visit Website ↗</a>
      <button className="secondary-action" type="button" onClick={installApp}>Install App</button>
      <button className="secondary-action" type="button" onClick={shareApp}>Share</button>
    </div>
    {showHelp && <div className="install-help" role="status">
      <strong>Install GCash Paylinks</strong>
      <p>In the app tab that just opened, use your browser menu to install it.</p>
      <ol>
        <li>Open the app in Chrome on Android.</li>
        <li>Tap the three-dot menu.</li>
        <li>Select <b>Install app</b> or <b>Add to Home screen</b>.</li>
        <li>Confirm installation.</li>
      </ol>
      <p>On iPhone, open the app in Safari, tap Share, then choose <b>Add to Home Screen</b>.</p>
    </div>}
    {notice && <p role="status" className="install-help">{notice} <a href={APP_URL}>{APP_URL}</a></p>}
  </>;
}

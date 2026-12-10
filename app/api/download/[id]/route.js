import { admin } from '../../../../lib/supabase';

export const dynamic = 'force-dynamic';

function deviceDetails(headers) {
  const ua = headers.get('user-agent') || '';
  const modelHint = headers.get('sec-ch-ua-model') || '';
  const platformHint = (headers.get('sec-ch-ua-platform') || '').replace(/^"|"$/g, '');
  const platformVersion = (headers.get('sec-ch-ua-platform-version') || '').replace(/^"|"$/g, '');
  let deviceType = /tablet|ipad/i.test(ua) ? 'Tablet' : /mobile|android|iphone|ipod/i.test(ua) ? 'Mobile' : 'Desktop';
  let deviceModel = modelHint.replace(/^"|"$/g, '').trim();
  if (!deviceModel) {
    const android = ua.match(/Android[^;)]*;\s*([^;)]+?)(?:\s+Build\/[^;)]+)?[;) ]/i);
    if (android && !/^(?:wv|k|linux|android)$/i.test(android[1].trim())) deviceModel = android[1].trim();
    else if (/iPad/i.test(ua)) deviceModel = 'iPad';
    else if (/iPhone/i.test(ua)) deviceModel = 'iPhone (model not disclosed)';
    else if (/iPod/i.test(ua)) deviceModel = 'iPod';
  }
  if (!deviceModel) deviceModel = 'Unknown';

  let osName = platformHint || '';
  let osVersion = platformVersion;
  if (!osName) {
    const android = ua.match(/Android[ /]([0-9.]+)/i);
    const ios = ua.match(/(?:iPhone|iPad|iPod).*?OS ([0-9_]+)/i);
    const windows = ua.match(/Windows NT ([0-9.]+)/i);
    const mac = ua.match(/Mac OS X ([0-9_.]+)/i);
    if (android) { osName = 'Android'; osVersion = android[1]; }
    else if (ios) { osName = 'iOS'; osVersion = ios[1].replace(/_/g, '.'); }
    else if (windows) { osName = 'Windows'; osVersion = windows[1]; }
    else if (mac) { osName = 'macOS'; osVersion = mac[1].replace(/_/g, '.'); }
    else if (/Linux/i.test(ua)) osName = 'Linux';
  }
  if (!osName) osName = 'Unknown';

  let browserName = 'Unknown';
  if (/Edg\//i.test(ua)) browserName = 'Edge';
  else if (/OPR\//i.test(ua)) browserName = 'Opera';
  else if (/SamsungBrowser\//i.test(ua)) browserName = 'Samsung Internet';
  else if (/CriOS\//i.test(ua)) browserName = 'Chrome (iOS)';
  else if (/FxiOS\//i.test(ua)) browserName = 'Firefox (iOS)';
  else if (/Firefox\//i.test(ua)) browserName = 'Firefox';
  else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browserName = 'Chrome';
  else if (/Safari\//i.test(ua)) browserName = 'Safari';

  return { device_model: deviceModel.slice(0, 120), device_type: deviceType, os_name: osName.slice(0, 60), os_version: (osVersion || 'Unknown').slice(0, 40), browser_name: browserName };
}

export async function GET(request, { params }) {
  const id = String(params?.id || '');
  if (!/^[0-9]+$/.test(id)) return new Response('App not found', { status: 404 });

  const db = admin();
  const { data: app, error } = await db
    .from('apps')
    .select('id, store_url, published')
    .eq('id', id)
    .eq('published', true)
    .maybeSingle();

  if (error || !app || typeof app.store_url !== 'string') {
    return new Response('Download unavailable', { status: 404 });
  }

  let destination;
  try {
    destination = new URL(app.store_url);
    if (!['http:', 'https:'].includes(destination.protocol)) throw new Error('Invalid URL');
  } catch {
    return new Response('Download unavailable', { status: 404 });
  }

  const { error: countError } = await db
    .from('app_download_events')
    .insert({ app_id: app.id, ...deviceDetails(request.headers) });

  if (countError) {
    console.error('Unable to record app download click:', countError.message);
    return new Response('Download tracking is not configured yet. Please try again later.', { status: 503 });
  }

  return Response.redirect(destination.toString(), 302);
}

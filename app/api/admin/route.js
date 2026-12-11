import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'crypto';
import { admin } from '../../../lib/supabase';
const token = () => createHmac('sha256', process.env.ADMIN_PASSWORD || '').update('kap-admin-session').digest('hex');
const same = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };
const authed = () => !!process.env.ADMIN_PASSWORD && same(cookies().get('kap_admin')?.value || '', token());
const FIELDS = ['name', 'developer', 'category', 'section', 'rating', 'icon_url', 'store_url', 'website_url', 'description', 'published'];
const json = (d, s = 200) => Response.json(d, { status: s });
function validWebUrl(value) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}
export async function GET() {
  if (!authed()) return json({ error: 'Unauthorized' }, 401);
  const db = admin();
  const [{ data, error }, { data: repos, error: repoError }, { data: counts, error: countError }, { data: events, error: eventsError }] = await Promise.all([
    db.from('apps').select('*').order('created_at', { ascending: false }),
    db.from('app_repositories').select('app_id, repo_url'),
    db.from('app_download_counts').select('app_id, download_count'),
    db.from('app_download_events').select('id, app_id, clicked_at, device_model, device_type, os_name, os_version, browser_name').order('clicked_at', { ascending: false }).limit(250),
  ]);
  if (error) return json({ error: error.message }, 500);
  if (repoError) return json({ error: 'Private repository storage is not ready. Run supabase/app-repositories.sql in Supabase SQL Editor.' }, 500);
  if (countError || eventsError) return json({ error: 'Device analytics database is not ready. Run supabase/app-download-device-analytics.sql in Supabase SQL Editor.' }, 500);
  const repoByApp = new Map((repos || []).map((r) => [String(r.app_id), r.repo_url]));
  const countByApp = new Map((counts || []).map((r) => [String(r.app_id), Number(r.download_count || 0)]));
  const appNames = new Map((data || []).map((app) => [String(app.id), app.name]));
  return json({
    apps: (data || []).map((app) => ({ ...app, repo_url: repoByApp.get(String(app.id)) || '', download_count: countByApp.get(String(app.id)) || 0 })),
    download_events: (events || []).map((event) => ({ ...event, app_name: appNames.get(String(event.app_id)) || 'Deleted app' })),
  });
}
export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  if (b.action === 'login') {
    if (!process.env.ADMIN_PASSWORD || !same(String(b.password || ''), process.env.ADMIN_PASSWORD)) return json({ error: 'Wrong password' }, 401);
    cookies().set('kap_admin', token(), { httpOnly: true, secure: true, sameSite: 'strict', path: '/', maxAge: 60 * 60 * 8 });
    return json({ ok: true });
  }
  if (b.action === 'logout') { cookies().delete('kap_admin'); return json({ ok: true }); }
  if (!authed()) return json({ error: 'Unauthorized' }, 401);
  const db = admin();
  if (b.action === 'delete') { const { error } = await db.from('apps').delete().eq('id', b.id); return error ? json({ error: error.message }, 500) : json({ ok: true }); }
  if (b.action === 'save') {
    const row = Object.fromEntries(FIELDS.filter(f => f in b.app).map(f => [f, b.app[f]]));
    if (!row.name?.trim()) return json({ error: 'Name is required' }, 400);
    if (!validWebUrl(String(row.website_url || '').trim())) return json({ error: 'Enter a valid website URL beginning with http:// or https://.' }, 400);
    if (row.website_url) row.website_url = String(row.website_url).trim();
    const repoUrl = String(b.app.repo_url || '').trim();
    if (repoUrl) { let parsed; try { parsed = new URL(repoUrl); } catch { return json({ error: 'Enter a valid GitHub repository URL.' }, 400); } if (parsed.protocol !== 'https:' || !['github.com', 'www.github.com'].includes(parsed.hostname) || parsed.pathname.split('/').filter(Boolean).length !== 2) return json({ error: 'Enter a valid GitHub repository URL.' }, 400); }
    const result = b.app.id ? await db.from('apps').update(row).eq('id', b.app.id).select('id').single() : await db.from('apps').insert(row).select('id').single();
    if (result.error) return json({ error: result.error.message }, 500);
    const appId = result.data.id;
    const repoResult = repoUrl ? await db.from('app_repositories').upsert({ app_id: appId, repo_url: repoUrl, updated_at: new Date().toISOString() }, { onConflict: 'app_id' }) : await db.from('app_repositories').delete().eq('app_id', appId);
    return repoResult.error ? json({ error: 'App saved, but repository URL could not be saved: ' + repoResult.error.message }, 500) : json({ ok: true });
  }
  return json({ error: 'Unknown action' }, 400);
}

import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'crypto';
import { admin } from '../../../lib/supabase';
const token = () => createHmac('sha256', process.env.ADMIN_PASSWORD || '').update('kap-admin-session').digest('hex');
const same = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y); };
const authed = () => !!process.env.ADMIN_PASSWORD && same(cookies().get('kap_admin')?.value || '', token());
const FIELDS = ['name', 'developer', 'category', 'section', 'rating', 'icon_url', 'store_url', 'description', 'published'];
const json = (d, s = 200) => Response.json(d, { status: s });
export async function GET() {
  if (!authed()) return json({ error: 'Unauthorized' }, 401);
  const { data, error } = await admin().from('apps').select('*').order('created_at', { ascending: false });
  return error ? json({ error: error.message }, 500) : json(data);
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
    const { error } = b.app.id ? await db.from('apps').update(row).eq('id', b.app.id) : await db.from('apps').insert(row);
    return error ? json({ error: error.message }, 500) : json({ ok: true });
  }
  return json({ error: 'Unknown action' }, 400);
}

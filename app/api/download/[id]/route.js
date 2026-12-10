import { admin } from '../../../../lib/supabase';

export const dynamic = 'force-dynamic';

export async function GET(_request, { params }) {
  const id = String(params?.id || '');
  if (!/^\\d+$/.test(id)) return new Response('App not found', { status: 404 });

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
    .insert({ app_id: app.id });

  if (countError) {
    console.error('Unable to record app download click:', countError.message);
    return new Response('Download tracking is not configured yet. Please try again later.', { status: 503 });
  }

  return Response.redirect(destination.toString(), 302);
}

/**
 * /api/admin/settings — API de préférences admin stockées dans Neon Postgres (table konate_key_value).
 * Protégée par le cookie de session admin signé.
 */
export const prerender = false;

import type { APIRoute } from 'astro';
import { getDbValue, setDbValue } from '../../../lib/db';
import { jetonDepuisEnTete, jetonValide } from '../../../lib/server-data';

const PREFIX = 'konate_setting_';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });

export const GET: APIRoute = async ({ request, url }) => {
  const jeton = jetonDepuisEnTete(request);
  if (!jetonValide(jeton)) return json({ ok: false, error: 'Non autorisé.' }, 401);

  const key = url.searchParams.get('key')?.trim();
  if (!key) return json({ ok: false, error: 'Clé manquante.' }, 400);

  const value = await getDbValue(`${PREFIX}${key}`);
  return json({ ok: true, value });
};

export const POST: APIRoute = async ({ request }) => {
  const jeton = jetonDepuisEnTete(request);
  if (!jetonValide(jeton)) return json({ ok: false, error: 'Non autorisé.' }, 401);

  let body: { key?: string; value?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'JSON invalide.' }, 400);
  }

  const key = body.key?.trim();
  if (!key) return json({ ok: false, error: 'Clé manquante.' }, 400);

  const ok = await setDbValue(`${PREFIX}${key}`, body.value ?? null);
  return json({ ok, success: ok });
};

export const DELETE: APIRoute = async ({ request }) => {
  const jeton = jetonDepuisEnTete(request);
  if (!jetonValide(jeton)) return json({ ok: false, error: 'Non autorisé.' }, 401);

  let body: { key?: string };
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: 'JSON invalide.' }, 400);
  }

  const key = body.key?.trim();
  if (!key) return json({ ok: false, error: 'Clé manquante.' }, 400);

  const ok = await setDbValue(`${PREFIX}${key}`, null);
  return json({ ok, success: ok });
};

/** POST /api/admin/logout — supprime le cookie de session admin. */
export const prerender = false;

import type { APIRoute } from 'astro';
import { nomCookieSession } from '../../../lib/server-data';

export const POST: APIRoute = async () => {
  const reponse = new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'content-type': 'application/json; charset=utf-8' }
  });
  reponse.headers.append('set-cookie', `${nomCookieSession}=; path=/; httpOnly; sameSite=lax; max-age=0`);
  return reponse;
};

// src/pages/api/admin/settings.ts
// Simple key/value storage API (GET/POST/DELETE) for admin settings.
// Stores data in the production database via Prisma instead of local files.

import type { RequestHandler } from "@sveltejs/kit";
import { prisma } from "$lib/prisma";

/** Helper to fetch a setting value */
async function getValue(key: string): Promise<any | null> {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row ? row.value : null;
}

/** Helper to upsert a setting */
async function setValue(key: string, value: any) {
  await prisma.setting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
}

/** Helper to delete a setting */
async function deleteValue(key: string) {
  await prisma.setting.delete({ where: { key } }).catch(() => {}); // ignore if missing
}

export const GET: RequestHandler = async ({ url }) => {
  const key = url.searchParams.get("key");
  if (!key) {
    return new Response(JSON.stringify({ error: "Missing key" }), { status: 400 });
  }
  const value = await getValue(key);
  return new Response(JSON.stringify({ value }));
};

export const POST: RequestHandler = async ({ request }) => {
  const { key, value } = await request.json();
  if (!key) {
    return new Response(JSON.stringify({ error: "Missing key" }), { status: 400 });
  }
  await setValue(key, value);
  return new Response(JSON.stringify({ success: true }));
};

export const DELETE: RequestHandler = async ({ request }) => {
  const { key } = await request.json();
  if (!key) {
    return new Response(JSON.stringify({ error: "Missing key" }), { status: 400 });
  }
  await deleteValue(key);
  return new Response(JSON.stringify({ success: true }));
};

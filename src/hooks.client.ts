// src/hooks.client.ts
// SvelteKit client‑side hook – runs once in the browser before any page loads.
// We initialise the LocalStorage proxy so that every call to `window.localStorage`
// is redirected to our server‑side settings API (which stores data in the
// production database via Prisma).

import { initLocalStorageProxy } from '$lib/localStorageProxy';

/**
 * This hook is called by SvelteKit on the client side. It must return an
 * object with a `handle` function, but we only need to run side‑effects.
 */
export const handle = async ({ event, resolve }) => {
  // Initialise the proxy exactly once.
  initLocalStorageProxy();
  // Continue with the normal request handling.
  return resolve(event);
};

// src/lib/localStorageProxy.ts
// Async proxy that redirects window.localStorage calls to the server‑side settings API.
// This keeps the same API surface while persisting data in the production database via Prisma.

export function initLocalStorageProxy() {
  if (typeof window === 'undefined') return;

  // Helper to perform an async fetch request to the settings endpoint.
  const request = async (method: string, key: string, value?: any) => {
    const url = method === 'GET' ? `/api/admin/settings?key=${encodeURIComponent(key)}` : '/api/admin/settings';
    const opts: RequestInit = {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: method === 'GET' ? undefined : JSON.stringify({ key, value })
    };
    const resp = await fetch(url, opts);
    if (!resp.ok) {
      console.error(`LocalStorage proxy error ${resp.status}`);
      return null;
    }
    const data = await resp.json();
    return data.value ?? data.success ?? null;
  };

  // We cast to unknown then to Storage because the Storage interface is synchronous,
  // but our implementation returns Promises. Consumers must `await` the calls.
  const proxy: Storage = {
    async getItem(key: string) {
      const val = await request('GET', key);
      return val === null ? null : String(val);
    },
    async setItem(key: string, value: any) {
      await request('POST', key, value);
    },
    async removeItem(key: string) {
      await request('DELETE', key);
    },
    clear() {
      console.warn('LocalStorage proxy clear() not implemented');
    },
  } as unknown as Storage;

  // @ts-ignore – intentionally replace native implementation.
  window.localStorage = proxy;
}

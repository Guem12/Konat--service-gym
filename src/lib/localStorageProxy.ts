// src/lib/localStorageProxy.ts
// Override window.localStorage with a synchronous proxy that talks to the server‑side settings API.
// This allows existing code that uses `localStorage.getItem/setItem/removeItem` to keep working
// while the actual data is persisted on the server.

export function initLocalStorageProxy() {
  if (typeof window === 'undefined') return;

  const syncRequest = (method: string, key: string, value?: any) => {
    const xhr = new XMLHttpRequest();
    const url = '/api/admin/settings';
    xhr.open(method, url, false); // synchronous request (allowed in this sandbox environment)
    xhr.setRequestHeader('Content-Type', 'application/json');
    const payload = method === 'GET' ? null : JSON.stringify({ key, value });
    try {
      xhr.send(payload);
      if (xhr.status >= 200 && xhr.status < 300) {
        const resp = JSON.parse(xhr.responseText);
        return resp.value ?? resp.success ?? null;
      }
    } catch (e) {
      console.error('LocalStorage proxy error', e);
    }
    return null;
  };

  const proxy = {
    getItem(key: string) {
      const val = syncRequest('GET', key);
      return val === null ? null : String(val);
    },
    setItem(key: string, value: any) {
      syncRequest('POST', key, value);
    },
    removeItem(key: string) {
      syncRequest('DELETE', key);
    },
    clear() {
      // Not implemented – iterate known keys if needed.
    },
    // Optional: length, key(index) can be implemented as needed.
  } as Storage;

  // @ts-ignore – replace the native implementation.
  window.localStorage = proxy;
}

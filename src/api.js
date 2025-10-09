const BASE_URL = "https://inventario-api-plw6.onrender.com";
const KEY  = import.meta.env.VITE_API_KEY;

async function request(path, opts = {}) {
  const headers = { "x-api-key": KEY, ...(opts.headers || {}) };
  const res = await fetch(`${BASE}/api${path}`, { ...opts, headers });
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try { msg += ` - ${await res.text()}` } catch {}
    throw new Error(msg);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  categories: {
    list: () => request("/categories"),
    create: (name) =>
      request("/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      }),
  },
  products: {
    list: () => request("/products"),
    create: (data) =>
      request("/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }),
    stock: (id) => request(`/products/${id}/stock`),
    update: (id, data) =>
    request(`/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  remove: (id) =>
    request(`/products/${id}`, { method: "DELETE" }),
  },
  movements: {
    list: (productId) =>
      request(`/movements${productId ? `?productId=${productId}` : ""}`),
    create: (data) =>
      request("/movements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }),
    remove: (id) => request(`/movements/${id}`, { method: "DELETE" }),
  },
  
};
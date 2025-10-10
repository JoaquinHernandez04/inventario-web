const BASE_URL = "https://inventario-api-plw6.onrender.com";
const API_KEY = "super-secreta-123"; // debe coincidir con la del backend

// --- FUNCIONES AUXILIARES ---
async function request(path, options = {}) {
    const res = await fetch(`${BASE_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            "x-api-key": API_KEY,
            ...(options.headers || {}),
        },
    });

    if (!res.ok) {
        const msg = await res.text();
        throw new Error(`Error ${res.status}: ${msg}`);
    }

    // Si hay contenido, parseamos JSON
    const contentType = res.headers.get("content-type");
    if (contentType && contentType.includes("application/json")) {
        return await res.json();
    }
    return null;
}

// --- ENDPOINTS DE LA API ---
export const api = {
  categories: {
        list: () => request("/api/categories"),
    create: (name) =>
        request("/api/categories", {
            method: "POST",
        body: JSON.stringify({ name }),
      }),
  },

  products: {
      list: () => request("/api/products"),
    create: (data) =>
        request("/api/products", {
            method: "POST",
        body: JSON.stringify(data),
      }),
      update: (id, data) =>
          request(`/api/products/${id}`, {
              method: "PUT",
              body: JSON.stringify(data),
          }),
      delete: (id) =>
          request(`/api/products/${id}`, {
              method: "DELETE",
          }),
      stock: (id) => request(`/api/products/${id}/stock`),
  },

    movements: {
        list: () => request("/api/movements"),
    create: (data) =>
        request("/api/movements", {
            method: "POST",
          body: JSON.stringify({
              productId: Number(data.productId),
              type: data.type,
              quantity: Number(data.quantity),
          }),
      }),
    },
};
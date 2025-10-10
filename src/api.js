const BASE = import.meta.env.VITE_API_URL || "https://inventario-api-plw6.onrender.com/api";
const headers = {
    "x-api-key": "super-secreta-123",
    "Content-Type": "application/json"
};

export const api = {
  categories: {
        list: () => fetch(`${BASE}/categories`, { headers }).then(r => r.json()),
    create: (name) =>
        fetch(`${BASE}/categories`, {
            method: "POST",
          headers,
        body: JSON.stringify({ name }),
      }),
  },

  products: {
      list: () => fetch(`${BASE}/products`, { headers }).then(r => r.json()),
    create: (data) =>
        fetch(`${BASE}/products`, {
            method: "POST",
          headers,
        body: JSON.stringify(data),
      }),
      update: (id, data) =>
          fetch(`${BASE}/products/${id}`, {
              method: "PUT",
              headers,
              body: JSON.stringify(data),
          }),
      delete: (id) =>
          fetch(`${BASE}/products/${id}`, {
              method: "DELETE",
              headers,
          }),
  },

  movements: {
      list: () => fetch(`${BASE}/movements`, { headers }).then(r => r.json()),
    create: (data) =>
        fetch(`${BASE}/movements`, {
            method: "POST",
          headers,
        body: JSON.stringify(data),
      }),
    },
};
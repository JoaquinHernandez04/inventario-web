import { useEffect, useState } from "react";
import { api } from "./api";

export default function App() {
    const [cats, setCats] = useState([]);
    const [prods, setProds] = useState([]);
    const [catName, setCatName] = useState("");

    const [pForm, setPForm] = useState({
        name: "",
        sku: "",
        priceCents: "",
        categoryId: "",
        description: "",
    });

    useEffect(() => { load(); }, []);

    async function load() {
        const [c, p] = await Promise.all([api.categories.list(), api.products.list()]);
        setCats(c);
      const withStock = await Promise.all(
          p.map(async (prod) => {
              try {
                  const s = await api.products.stock(prod.id);
                  return { ...prod, stock: s.stock };
              } catch {
                  return { ...prod, stock: "?" };
              }
          })
      );
      setProds(withStock);
  }

    async function addCategory(e) {
        e.preventDefault();
        if (!catName.trim()) return;
        await api.categories.create(catName.trim());
        setCatName("");
        await load();
    }

    async function addProduct(e) {
        e.preventDefault();
        const { name, sku, priceCents, categoryId, description } = pForm;
        if (!name || !sku || !priceCents || !categoryId) {
            alert("Completá nombre, SKU, precio y categoría");
            return;
        }
        await api.products.create({
            name,
            sku,
            priceCents: Number(priceCents),
            description: description?.trim() || null,
            categoryId: Number(categoryId),
        });
        setPForm({ name: "", sku: "", priceCents: "", categoryId: "", description: "" });
        await load();
    }

  return (
      <div style={styles.container}>
          <h1 style={styles.title}>📦 Inventario & Movimientos</h1>

          {/* Categorías */}
          <section style={styles.card}>
              <h2 style={styles.subtitle}>Categorías</h2>
              <form onSubmit={addCategory} style={styles.formRow}>
                  <input
                      placeholder="Nueva categoría"
                      value={catName}
                      onChange={(e) => setCatName(e.target.value)}
                      style={styles.input}
                  />
                  <button style={styles.button}>Agregar</button>
              </form>
              <ul style={styles.list}>
                  {cats.map((c) => (
                      <li key={c.id} style={styles.listItem}>{c.name}</li>
                  ))}
              </ul>
          </section>

          {/* Nuevo producto */}
          <section style={styles.card}>
              <h2 style={styles.subtitle}>Nuevo producto</h2>
              <form onSubmit={addProduct} style={styles.gridForm}>
                  <input
                      placeholder="Nombre"
                      value={pForm.name}
                      onChange={(e) => setPForm({ ...pForm, name: e.target.value })}
                      style={styles.input}
                  />
                  <input
                      placeholder="SKU"
                      value={pForm.sku}
                      onChange={(e) => setPForm({ ...pForm, sku: e.target.value })}
                      style={styles.input}
                  />
                  <input
                      type="number"
                      step="0.01"
                      placeholder="Precio ($)"
                      value={pForm.priceCents / 100 || ""}
                      onChange={(e) =>
                          setPForm({
                              ...pForm,
                              priceCents: Math.round(Number(e.target.value) * 100),
                          })
                      }
                      style={styles.input}
                  />
                  <select
                      value={pForm.categoryId}
                      onChange={(e) => setPForm({ ...pForm, categoryId: e.target.value })}
                      style={styles.input}
                  >
                      <option value="">Categoría</option>
                      {cats.map((c) => (
                          <option key={c.id} value={c.id}>
                              {c.name}
                          </option>
                      ))}
                  </select>
                  <input
                      placeholder="Descripción (opcional)"
                      value={pForm.description}
                      onChange={(e) => setPForm({ ...pForm, description: e.target.value })}
                      style={styles.input}
                  />
                  <button style={styles.button}>Crear</button>
              </form>
          </section>

          {/* Productos */}
          <section style={styles.card}>
              <h2 style={styles.subtitle}>Productos</h2>
              <div style={{ overflowX: "auto" }}>
                  <table style={styles.table}>
                      <thead>
                          <tr>
                              <th style={styles.th}>Nombre</th>
                              <th style={styles.th}>SKU</th>
                              <th style={styles.th}>Precio</th>
                              <th style={styles.th}>Categoría</th>
                              <th style={styles.th}>Stock</th>
                          </tr>
                      </thead>
                      <tbody>
                          {prods.map((p) => (
                              <tr key={p.id} style={styles.tr}>
                                  <td style={styles.td}>{p.name}</td>
                                  <td style={styles.td}>{p.sku}</td>
                                  <td style={styles.td}>${(p.priceCents / 100).toFixed(2)}</td>
                                  <td style={styles.td}>{p.category?.name}</td>
                                  <td style={{ ...styles.td, textAlign: "center" }}>{p.stock ?? "..."}</td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
          </section>
    </div>
  );
}

// --- 🎨 Estilos modo oscuro elegante ---
const styles = {
    container: {
        maxWidth: 1000,
        margin: "20px auto",
        fontFamily: "Inter, system-ui, sans-serif",
        padding: "0 10px",
        backgroundColor: "#121212",
        color: "#e0e0e0",
        minHeight: "100vh",
    },
    title: {
        textAlign: "center",
        color: "#4dabf7",
        marginBottom: 30,
        fontWeight: 700,
    },
    subtitle: {
        marginBottom: 10,
        color: "#f1f1f1",
    },
    card: {
      background: "#1e1e1e",
      borderRadius: 12,
      padding: 20,
        marginBottom: 25,
        boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
    },
    formRow: {
        display: "flex",
        gap: 8,
        marginBottom: 12,
        flexWrap: "wrap",
    },
    gridForm: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
        gap: 10,
        alignItems: "center",
    },
    input: {
      padding: 10,
      border: "1px solid #333",
      borderRadius: 6,
      fontSize: 14,
      background: "#2a2a2a",
      color: "#eee",
      flex: 1,
      outline: "none",
    },
    button: {
      background: "#4dabf7",
      color: "white",
      border: "none",
      borderRadius: 6,
      padding: "10px 16px",
      cursor: "pointer",
        transition: "background 0.3s, transform 0.2s",
    },
    list: {
        listStyle: "none",
        paddingLeft: 0,
        margin: 0,
    },
    listItem: {
        padding: "6px 0",
        borderBottom: "1px solid #333",
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        minWidth: 500,
    },
    th: {
        textAlign: "left",
        padding: "10px 6px",
        borderBottom: "2px solid #333",
        color: "#81d4fa",
        fontWeight: 600,
    },
    td: {
        padding: "10px 6px",
        borderBottom: "1px solid #2a2a2a",
    },
    tr: {
        transition: "background 0.2s",
    },
};
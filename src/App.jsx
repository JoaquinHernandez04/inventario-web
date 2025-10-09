import { useEffect, useState } from "react";
import { api } from "./api";

export default function App() {
    const [cats, setCats] = useState([]);
    const [prods, setProds] = useState([]);
    const [movs, setMovs] = useState([]);
    const [catName, setCatName] = useState("");

    const [pForm, setPForm] = useState({
        name: "",
        sku: "",
        priceCents: "",
        categoryId: "",
        description: "",
    });

    const [mForm, setMForm] = useState({
        productId: "",
        quantity: "",
        type: "entrada",
    });

    useEffect(() => {
        load();
    }, []);

    async function load() {
        const [c, p, m] = await Promise.all([
            api.categories.list(),
            api.products.list(),
            api.movements.list(),
        ]);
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
        setMovs(m);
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

    async function addMovement(e) {
        e.preventDefault();
        const { productId, quantity, type } = mForm;
        if (!productId || !quantity) {
            alert("Seleccioná producto y cantidad");
            return;
        }
        await api.movements.create({
            productId: Number(productId),
            quantity: Number(quantity),
            type,
        });
        setMForm({ productId: "", quantity: "", type: "entrada" });
        await load();
    }

  return (
      <div style={styles.page}>
          <header style={styles.header}>
              <h1>📦 Inventario & Movimientos</h1>
          </header>

          <main style={styles.container}>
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
                          <li key={c.id} style={styles.listItem}>
                              {c.name}
                          </li>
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

              {/* Movimientos */}
              <section style={styles.card}>
                  <h2 style={styles.subtitle}>Registrar movimiento</h2>
                  <form onSubmit={addMovement} style={styles.gridForm}>
                      <select
                          value={mForm.productId}
                          onChange={(e) => setMForm({ ...mForm, productId: e.target.value })}
                          style={styles.input}
                      >
                          <option value="">Producto</option>
                          {prods.map((p) => (
                              <option key={p.id} value={p.id}>
                                  {p.name}
                              </option>
                          ))}
                      </select>
                      <input
                          type="number"
                          placeholder="Cantidad"
                          value={mForm.quantity}
                          onChange={(e) => setMForm({ ...mForm, quantity: e.target.value })}
                          style={styles.input}
                      />
                      <select
                          value={mForm.type}
                          onChange={(e) => setMForm({ ...mForm, type: e.target.value })}
                          style={styles.input}
                      >
                          <option value="entrada">Entrada</option>
                          <option value="salida">Salida</option>
                      </select>
                      <button style={styles.button}>Registrar</button>
                  </form>

                  <h3 style={{ color: "#81d4fa", marginTop: 20 }}>Movimientos recientes</h3>
                  <ul style={styles.list}>
                      {movs.slice(0, 5).map((m) => (
                          <li key={m.id} style={styles.listItem}>
                              {m.product?.name || "?"} — {m.type} ({m.quantity})
                          </li>
                      ))}
                  </ul>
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
          </main>
    </div>
  );
}

// 🎨 Estilos modo oscuro mejorado + centrado completo
const styles = {
    page: {
        background: "#0d0d0d",
        color: "#e0e0e0",
        minHeight: "100vh",
        margin: 0,
        padding: 0,
    },
    header: {
        background: "#111",
        textAlign: "center",
        padding: "20px 0",
        borderBottom: "1px solid #222",
        color: "#4dabf7",
        fontSize: "1.6rem",
        fontWeight: "bold",
    },
    container: {
        width: "90%",
        maxWidth: 1200,
        margin: "30px auto",
    },
    card: {
        background: "#1a1a1a",
        borderRadius: 10,
      padding: 20,
        marginBottom: 25,
        boxShadow: "0 2px 8px rgba(0,0,0,0.3)",
    },
    subtitle: {
        color: "#f1f1f1",
        marginBottom: 12,
    },
    formRow: {
        display: "flex",
        gap: 8,
        flexWrap: "wrap",
        marginBottom: 12,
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
      background: "#2a2a2a",
        color: "#eee",
    },
    button: {
        background: "#4dabf7",
        color: "white",
        border: "none",
        borderRadius: 6,
        padding: "10px 16px",
        cursor: "pointer",
        transition: "background 0.3s",
    },
    list: { listStyle: "none", paddingLeft: 0 },
    listItem: {
        padding: "6px 0",
        borderBottom: "1px solid #333",
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
    },
    th: {
        textAlign: "left",
        padding: "10px 6px",
        borderBottom: "2px solid #333",
        color: "#81d4fa",
    },
    td: {
        padding: "10px 6px",
        borderBottom: "1px solid #222",
    },
    tr: { transition: "background 0.2s" },
};
import { useEffect, useState } from "react";
import { api } from "../api";

export default function Home() {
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

    useEffect(() => {
        load();
    }, []);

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
      <>
          <section className="card">
        <h2>Categorías</h2>
              <form onSubmit={addCategory} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <input
                      placeholder="Nueva categoría"
                      value={catName}
                      onChange={(e) => setCatName(e.target.value)}
                  />
          <button>Agregar</button>
        </form>
              <ul className="list">
                  {cats.map((c) => (
                      <li key={c.id} className="list-item">
                          {c.name}
                      </li>
                  ))}
              </ul>
      </section>

          <section className="card">
        <h2>Nuevo producto</h2>
              <form
                  onSubmit={addProduct}
                  style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                      gap: 10,
                  }}
              >
                  <input
                      placeholder="Nombre"
                      value={pForm.name}
                      onChange={(e) => setPForm({ ...pForm, name: e.target.value })}
                  />
                  <input
                      placeholder="SKU"
                      value={pForm.sku}
                      onChange={(e) => setPForm({ ...pForm, sku: e.target.value })}
                  />
                  <input
                      type="number"
                      step="0.01"
                      placeholder="Precio ($)"
                      value={pForm.priceCents / 100 || ""}
                      onChange={(e) =>
                          setPForm({ ...pForm, priceCents: Math.round(Number(e.target.value) * 100) })
                      }
                  />
                  <select
                      value={pForm.categoryId}
                      onChange={(e) => setPForm({ ...pForm, categoryId: e.target.value })}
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
                  />
          <button>Crear</button>
        </form>
      </section>

          <section className="card">
        <h2>Productos</h2>
              <div style={{ overflowX: "auto" }}>
                  <table>
                      <thead>
                          <tr>
                              <th>Nombre</th>
                              <th>SKU</th>
                              <th>Precio</th>
                              <th>Categoría</th>
                              <th>Stock</th>
                          </tr>
                      </thead>
                      <tbody>
                          {prods.map((p) => (
                              <tr key={p.id}>
                                  <td>{p.name}</td>
                                  <td>{p.sku}</td>
                                  <td>${(p.priceCents / 100).toFixed(2)}</td>
                                  <td>{p.category?.name}</td>
                                  <td style={{ textAlign: "center" }}>{p.stock ?? "..."}</td>
                              </tr>
                          ))}
                      </tbody>
                  </table>
              </div>
      </section>
      </>
  );
}

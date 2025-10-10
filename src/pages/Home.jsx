import { useEffect, useState } from "react";
import { api } from "../api";

export default function Home() {
  const [cats, setCats] = useState([]);
  const [prods, setProds] = useState([]);
    const [catName, setCatName] = useState("");
    const [editingId, setEditingId] = useState(null);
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
      const [c, p] = await Promise.all([
          api.categories.list(),
          api.products.list(),
      ]);
    setCats(c);
      setProds(p);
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
          alert("Completá todos los campos obligatorios");
      return;
      }
        await api.products.create({
            name,
            sku,
          priceCents: Math.round(Number(priceCents) * 100),
          description: description?.trim() || null,
          categoryId: Number(categoryId),
      });
        setPForm({ name: "", sku: "", priceCents: "", categoryId: "", description: "" });
      await load();
  }

    async function startEdit(prod) {
        setEditingId(prod.id);
        setPForm({
            name: prod.name,
            sku: prod.sku,
            priceCents: (prod.priceCents / 100).toString(),
            categoryId: prod.categoryId,
            description: prod.description || "",
        });
    }

    async function saveEdit(e) {
        e.preventDefault();
        if (!editingId) return;
        await api.products.update(editingId, {
            ...pForm,
            priceCents: Math.round(Number(pForm.priceCents) * 100),
            categoryId: Number(pForm.categoryId),
        });
        setEditingId(null);
        setPForm({ name: "", sku: "", priceCents: "", categoryId: "", description: "" });
        await load();
    }

    async function deleteProduct(id) {
        if (!confirm("¿Eliminar producto?")) return;
        await api.products.delete(id);
    await load();
  }

  return (
      <div className="content">
          <h1>Inventario & Movimientos</h1>

          {/* Categorías */}
          <section className="card">
        <h2>Categorías</h2>
              <form onSubmit={addCategory} style={{ display: "flex", gap: 8 }}>
                  <input
                      placeholder="Nueva categoría"
                      value={catName}
                      onChange={(e) => setCatName(e.target.value)}
                  />
          <button>Agregar</button>
        </form>
              <ul>
                  {cats.map((c) => (
                      <li key={c.id}>{c.name}</li>
          ))}
              </ul>
      </section>

          {/* Productos */}
          <section className="card">
              <h2>{editingId ? "Editar producto" : "Nuevo producto"}</h2>
              <form onSubmit={editingId ? saveEdit : addProduct} className="prod-form">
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
                      placeholder="Precio ($)"
                      value={pForm.priceCents}
                      onChange={(e) => setPForm({ ...pForm, priceCents: e.target.value })}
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
                  <button>{editingId ? "Guardar cambios" : "Crear"}</button>
        </form>
      </section>

          {/* Listado */}
          <section className="card">
              <h2>Productos</h2>
              <table>
                  <thead>
                      <tr>
                          <th>Nombre</th>
                          <th>SKU</th>
                          <th>Precio</th>
                          <th>Categoría</th>
                          <th>Acciones</th>
                      </tr>
                  </thead>
                  <tbody>
                      {prods.map((p) => (
                          <tr key={p.id}>
                              <td>{p.name}</td>
                              <td>{p.sku}</td>
                              <td>${(p.priceCents / 100).toFixed(2)}</td>
                              <td>{p.category?.name}</td>
                              <td>
                                  <button onClick={() => startEdit(p)}>✏️</button>{" "}
                                  <button onClick={() => deleteProduct(p.id)}>🗑️</button>
                              </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
      </section>
      </div>
  );
}

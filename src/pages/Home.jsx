import { useEffect, useState } from "react";
import { api } from "../api";

export default function Home() {
  const [cats, setCats] = useState([]);
  const [prods, setProds] = useState([]);
  const [catName, setCatName] = useState("");

  // alta producto
  const [pForm, setPForm] = useState({
    name: "", sku: "", priceCents: "", categoryId: "", description: ""
  });

  // edición producto
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "", sku: "", priceCents: "", categoryId: "", description: ""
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

  async function addCategory(e){
    e.preventDefault();
    if(!catName.trim()) return;
    await api.categories.create(catName.trim());
    setCatName("");
    await load();
  }

  async function addProduct(e){
    e.preventDefault();
    const { name, sku, priceCents, categoryId, description } = pForm;
    if(!name || !sku || !priceCents || !categoryId) {
      alert("Completá nombre, sku, precio y categoría");
      return;
    }
    await api.products.create({
      name,
      sku,
      priceCents: Number(priceCents),
      description: description?.trim() || null,
      categoryId: Number(categoryId),
    });
    setPForm({ name:"", sku:"", priceCents:"", categoryId:"", description:"" });
    await load();
  }

  // === Edición ===
  function startEdit(p) {
    setEditingId(p.id);
    setEditForm({
      name: p.name,
      sku: p.sku,
      priceCents: p.priceCents,
      categoryId: p.categoryId,
      description: p.description ?? "",
    });
    // hace scroll suave al form de edición
    setTimeout(() => document.getElementById("edit-form")?.scrollIntoView({ behavior: "smooth" }), 0);
  }

  async function saveEdit(e){
    e.preventDefault();
    const id = editingId;
    const { name, sku, priceCents, categoryId, description } = editForm;
    if(!id || !name || !sku || !priceCents || !categoryId) return alert("Completá nombre, sku, precio y categoría");
    await api.products.update(id, {
      name,
      sku,
      priceCents: Number(priceCents),
      description: description?.trim() || null,
      categoryId: Number(categoryId),
    });
    setEditingId(null);
    await load();
  }

  function cancelEdit(){
    setEditingId(null);
  }

  // === Borrado ===
  async function removeProduct(id){
    if(!confirm("¿Eliminar este producto?")) return;
    await api.products.remove(id);
    await load();
  }

  return (
    <div style={{maxWidth:1000, margin:"20px auto", fontFamily:"ui-sans-serif"}}>
      <h1>Inventario & Movimientos</h1>

      {/* Categorías */}
      <section style={card}>
        <h2>Categorías</h2>
        <form onSubmit={addCategory} style={{display:"flex", gap:8, marginBottom:12}}>
          <input placeholder="Nueva categoría" value={catName} onChange={e=>setCatName(e.target.value)} />
          <button>Agregar</button>
        </form>
        <ul>{cats.map(c => <li key={c.id}>{c.name}</li>)}</ul>
      </section>

      {/* Alta de producto */}
      <section style={card}>
        <h2>Nuevo producto</h2>
        <form onSubmit={addProduct} style={grid}>
          <input placeholder="Nombre" value={pForm.name} onChange={e=>setPForm({...pForm, name:e.target.value})} />
          <input placeholder="SKU" value={pForm.sku} onChange={e=>setPForm({...pForm, sku:e.target.value})} />
          <input type="number" placeholder="Precio (centavos)" value={pForm.priceCents} onChange={e=>setPForm({...pForm, priceCents:e.target.value})} />
          <select value={pForm.categoryId} onChange={e=>setPForm({...pForm, categoryId:e.target.value})}>
            <option value="">Categoría</option>
            {cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input placeholder="Descripción (opcional)" value={pForm.description} onChange={e=>setPForm({...pForm, description:e.target.value})} />
          <button>Crear</button>
        </form>
      </section>

      {/* Edición de producto (visible sólo si hay uno seleccionado) */}
      {editingId && (
        <section id="edit-form" style={{...card, borderColor:"#a3d3ff"}}>
          <h2>Editar producto</h2>
          <form onSubmit={saveEdit} style={grid}>
            <input placeholder="Nombre" value={editForm.name} onChange={e=>setEditForm({...editForm, name:e.target.value})} />
            <input placeholder="SKU" value={editForm.sku} onChange={e=>setEditForm({...editForm, sku:e.target.value})} />
            <input type="number" placeholder="Precio (centavos)" value={editForm.priceCents} onChange={e=>setEditForm({...editForm, priceCents:e.target.value})} />
            <select value={editForm.categoryId} onChange={e=>setEditForm({...editForm, categoryId:e.target.value})}>
              {cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input placeholder="Descripción (opcional)" value={editForm.description} onChange={e=>setEditForm({...editForm, description:e.target.value})} />
            <div style={{display:"flex", gap:8}}>
              <button>Guardar</button>
              <button type="button" onClick={cancelEdit}>Cancelar</button>
            </div>
          </form>
        </section>
      )}

      {/* Listado de productos */}
      <section style={card}>
        <h2>Productos</h2>
        <table style={{width:"100%", borderCollapse:"collapse"}}>
          <thead>
            <tr>
              <th style={th}>Nombre</th>
              <th style={th}>SKU</th>
              <th style={th}>Precio</th>
              <th style={th}>Categoría</th>
              <th style={th}>Stock</th>
              <th style={th}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {prods.map(p => (
              <tr key={p.id} style={{borderTop:"1px solid #eee"}}>
                <td style={td}>{p.name}</td>
                <td style={td}>{p.sku}</td>
                <td style={td}>${(p.priceCents/100).toFixed(2)}</td>
                <td style={td}>{p.category?.name}</td>
                <td style={{...td, textAlign:"center"}}>{p.stock ?? "..."}</td>
                <td style={{...td}}>
                  <div style={{display:"flex", gap:8}}>
                    <button onClick={() => startEdit(p)}>Editar</button>
                    <button onClick={() => removeProduct(p.id)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
            {prods.length === 0 && (
              <tr><td colSpan={6} style={td}>No hay productos aún.</td></tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const card = { border:"1px solid #ddd", borderRadius:10, padding:16, marginBottom:16 };
const grid = { display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr 2fr auto", gap:8, alignItems:"center" };
const th = { textAlign:"left", padding:"8px 4px" };
const td = { padding:"8px 4px" };
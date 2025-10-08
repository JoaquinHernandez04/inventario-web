import { useEffect, useState } from "react";
import { api } from "../api";

export default function Movements() {
  const [products, setProducts] = useState([]);
  const [list, setList] = useState([]);
  const [filterProduct, setFilterProduct] = useState("");

  const [form, setForm] = useState({
    productId: "",
    type: "IN",
    quantity: "",
    note: ""
  });

  useEffect(() => {
    init();
  }, []);

  async function init() {
    const ps = await api.products.list();
    setProducts(ps);
    await load();
  }

  async function load(productId) {
    const data = await api.movements.list(productId ? Number(productId) : undefined);
    setList(data);
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.productId || !form.quantity) return alert("Elegí producto y cantidad");
    await api.movements.create({
      productId: Number(form.productId),
      type: form.type,
      quantity: Number(form.quantity),
      note: form.note?.trim() || null
    });
    setForm({ productId: "", type: "IN", quantity: "", note: "" });
    await load(filterProduct);
  }

  async function removeItem(id) {
    if (!window.confirm("¿Eliminar movimiento?")) return;
    await api.movements.remove(id);
    await load(filterProduct);
  }

  return (
    <div style={{ maxWidth: 1000, margin: "20px auto", fontFamily: "ui-sans-serif" }}>
      <h1>Movimientos</h1>

      {/* Filtro */}
      <section style={card}>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <strong>Filtrar por producto:</strong>
          <select
            value={filterProduct}
            onChange={(e) => {
              const v = e.target.value;
              setFilterProduct(v);
              load(v);
            }}
          >
            <option value="">Todos</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.sku})
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Formulario */}
      <section style={card}>
        <h2>Nuevo movimiento</h2>
        <form
          onSubmit={submit}
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 3fr auto",
            gap: 8
          }}
        >
          <select
            value={form.productId}
            onChange={(e) => setForm({ ...form, productId: e.target.value })}
            required
          >
            <option value="">Producto</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.sku})
              </option>
            ))}
          </select>

          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="IN">Entrada</option>
            <option value="OUT">Salida</option>
          </select>

          <input
            type="number"
            min="1"
            placeholder="Cantidad"
            value={form.quantity}
            onChange={(e) => setForm({ ...form, quantity: e.target.value })}
            required
          />

          <input
            placeholder="Nota (opcional)"
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          />

          <button>Registrar</button>
        </form>
      </section>

      {/* Listado */}
      <section style={card}>
        <h2>Movimientos recientes</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={th}>Fecha</th>
              <th style={th}>Producto</th>
              <th style={th}>Tipo</th>
              <th style={th}>Cantidad</th>
              <th style={th}>Nota</th>
              <th style={th}></th>
            </tr>
          </thead>
          <tbody>
            {list.map((m) => (
              <tr key={m.id} style={{ borderTop: "1px solid #eee" }}>
                <td style={td}>{new Date(m.happenedAt).toLocaleString()}</td>
                <td style={td}>
                  {m.product?.name} ({m.product?.sku})
                </td>
                <td style={td}>{m.type}</td>
                <td style={{ ...td, textAlign: "center" }}>{m.quantity}</td>
                <td style={td}>{m.note || "-"}</td>
                <td style={{ ...td, textAlign: "right" }}>
                  <button onClick={() => removeItem(m.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr>
                <td style={td} colSpan={6}>
                  Sin movimientos aún.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const card = { border: "1px solid #ddd", borderRadius: 10, padding: 16, marginBottom: 16 };
const th = { textAlign: "left", padding: "8px 4px" };
const td = { padding: "8px 4px" };
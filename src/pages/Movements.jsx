import { useEffect, useState } from "react";
import { api } from "../api";

export default function Movements() {
    const [movs, setMovs] = useState([]);
    const [prods, setProds] = useState([]);
    const [form, setForm] = useState({
        productId: "",
        type: "ENTRADA",
        quantity: "",
    });

  useEffect(() => {
      load();
  }, []);

    async function load() {
      const [m, p] = await Promise.all([
          api.movements.list(),
          api.products.list(),
      ]);
      setMovs(m);
      setProds(p);
  }

    async function addMovement(e) {
        e.preventDefault();
      const { productId, type, quantity } = form;
      if (!productId || !quantity) {
          alert("Completa todos los campos");
          return;
      }
      await api.movements.create({
          productId: Number(productId),
        type,
        quantity: Number(quantity),
    });
      setForm({ productId: "", type: "ENTRADA", quantity: "" });
      await load();
  }

  return (
      <div className="content">
          <h1>Movimientos</h1>

          <section className="card">
              <h2>Registrar movimiento</h2>
              <form onSubmit={addMovement}>
          <select
                      value={form.productId}
                      onChange={(e) => setForm({ ...form, productId: e.target.value })}
          >
            <option value="">Producto</option>
                      {prods.map((p) => (
                          <option key={p.id} value={p.id}>
                              {p.name}
                          </option>
            ))}
                  </select>
                  <select
                      value={form.type}
                      onChange={(e) => setForm({ ...form, type: e.target.value })}
                  >
                      <option value="ENTRADA">Entrada</option>
                      <option value="SALIDA">Salida</option>
                  </select>
          <input
                      type="number"
            placeholder="Cantidad"
                      value={form.quantity}
                      onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  />
          <button>Registrar</button>
        </form>
      </section>

          <section className="card">
              <h2>Historial</h2>
              <table>
                  <thead>
                      <tr>
                          <th>Producto</th>
                          <th>Tipo</th>
                          <th>Cantidad</th>
                          <th>Fecha</th>
                      </tr>
                  </thead>
                  <tbody>
                      {movs.map((m) => (
                          <tr key={m.id}>
                              <td>{m.product?.name}</td>
                              <td>{m.type}</td>
                              <td>{m.quantity}</td>
                              <td>{new Date(m.createdAt).toLocaleString()}</td>
                          </tr>
                      ))}
                  </tbody>
              </table>
      </section>
      </div>
  );
}
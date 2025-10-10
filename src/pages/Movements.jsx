import { useEffect, useState } from "react";
import { api } from "../api";

export default function Movements() {
    const [movs, setMovs] = useState([]);
    const [prods, setProds] = useState([]);
    const [mForm, setMForm] = useState({ productId: "", quantity: "", type: "entrada" });

  useEffect(() => {
      load();
  }, []);

    async function load() {
        const [m, p] = await Promise.all([api.movements.list(), api.products.list()]);
        setMovs(m);
        setProds(p);
  }

    async function addMovement(e) {
        e.preventDefault();

        const { productId, quantity, type } = mForm;

        if (!productId || !quantity || Number(quantity) <= 0) {
            alert("Completá todos los campos con valores válidos");
            return;
        }

        const payload = {
            productId: Number(productId),
            quantity: Number(quantity),
            type: type === "entrada" ? "IN" : "OUT",
        };

        try {
            await api.movements.create(payload);
            setMForm({ productId: "", quantity: "", type: "entrada" });
            await load();
            alert("✅ Movimiento registrado correctamente");
        } catch (err) {
            console.error("Error al registrar movimiento:", err);
            alert("❌ No se pudo registrar el movimiento");
        }
    }

  return (
      <>
          <section className="card">
              <h2>Registrar movimiento</h2>
              <form
                  onSubmit={addMovement}
                  style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                      gap: 10,
                  }}
              >
          <select
                      value={mForm.productId}
                      onChange={(e) => setMForm({ ...mForm, productId: e.target.value })}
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
                  />
                  <select
                      value={mForm.type}
                      onChange={(e) => setMForm({ ...mForm, type: e.target.value })}
                  >
                      <option value="entrada">Entrada</option>
                      <option value="salida">Salida</option>
                  </select>
          <button>Registrar</button>
        </form>
      </section>

          <section className="card">
              <h2>Movimientos recientes</h2>
              <ul className="list">
                  {movs.slice(0, 10).map((m) => (
                      <li key={m.id} className="list-item">
                          {m.product?.name || "?"} — {m.type} ({m.quantity})
                      </li>
                  ))}
              </ul>
      </section>
      </>
  );
}

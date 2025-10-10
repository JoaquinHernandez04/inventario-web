import { useState } from "react";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ user: "", pass: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

      // Usuario fijo (puedes cambiarlo si querés)
      if (form.user === "Proyecto2025" && form.pass === "1234") {
      localStorage.setItem("logged", "true");
      onLogin();
    } else {
      setError("Usuario o contraseña incorrectos ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Inventario Pro</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="text"
            placeholder="Usuario"
            value={form.user}
            onChange={(e) => setForm({ ...form, user: e.target.value })}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={form.pass}
            onChange={(e) => setForm({ ...form, pass: e.target.value })}
          />
                  <button className="login-btn">Ingresar</button>
          {error && <p className="login-error">{error}</p>}
        </form>
      </div>
    </div>
  );
}

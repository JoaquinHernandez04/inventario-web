import { useState } from "react";

export default function Login({ onLogin, theme }) {
    const [user, setUser] = useState("");
    const [pass, setPass] = useState("");

    const handleSubmit = (e) => {
    e.preventDefault();
      if (user === "Proyecto2025" && pass === "1234") {
      onLogin();
    } else {
        alert("Usuario o contraseña incorrectos");
    }
  };

  return (
      <div className={`login-page ${theme}`}>
          <form className="login-card" onSubmit={handleSubmit}>
              <h1>📦 Inventario Pro</h1>
              <input
                  type="text"
                  placeholder="Usuario"
                  value={user}
                  onChange={(e) => setUser(e.target.value)}
              />
              <input
                  type="password"
                  placeholder="Contraseña"
                  value={pass}
                  onChange={(e) => setPass(e.target.value)}
              />
              <button type="submit">Ingresar</button>
          </form>
    </div>
  );
}
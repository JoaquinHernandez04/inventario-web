import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Movements from "./pages/Movements";
import "./App.css";
function Login({ onLogin }) {
    const [user, setUser] = useState("");
    const [pass, setPass] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (user === "Proyecto2025" && pass === "1234") {
            onLogin(true);
        } else {
            alert("❌ Usuario o contraseña incorrectos");
        }
    };

    return (
        <div className="login-container">
            <form className="login-card" onSubmit={handleSubmit}>
                <h2>Iniciar sesión</h2>
                <input
                    placeholder="Usuario"
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                />
                <input
                    placeholder="Contraseña"
                    type="password"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                />
                <button type="submit">Entrar</button>
            </form>
        </div>
    );
}
export default function App() {
    const [view, setView] = useState("home");
    const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");
    const [isLogged, setIsLogged] = useState(false);

    useEffect(() => {
        document.body.className = theme === "light" ? "light" : "";
        localStorage.setItem("theme", theme);
    }, [theme]);

    function toggleTheme() {
        setTheme(theme === "dark" ? "light" : "dark");
    }
    function handleLogout() { // 🟩 cerrar sesión
        setIsLogged(false);
    }

    // 🟩 si no está logueado, muestra login
    if (!isLogged) {
        return <Login onLogin={setIsLogged} />;
    }

  return (
      <div className="app">
          <header className="navbar">
              <div className="logo">📦 Inventario Pro</div>

              <nav>
                  <button
                      className={view === "home" ? "nav-btn active" : "nav-btn"}
                      onClick={() => setView("home")}
                  >
                      Inventario
                  </button>
                  <button
                      className={view === "movements" ? "nav-btn active" : "nav-btn"}
                      onClick={() => setView("movements")}
                  >
                      Movimientos
                  </button>

                  {/* 🟩 Contenedor de acciones (logout + tema) */}
                  <div className="nav-actions">
                      <button className="logout-btn" onClick={handleLogout}>🚪</button>
                      <button className="theme-toggle" onClick={toggleTheme}>
                          {theme === "dark" ? "🌞" : "🌙"}
                      </button>
                  </div>
              </nav>
          </header>

          <main className="content">
              {view === "home" ? <Home /> : <Movements />}
          </main>
    </div>
  );
}
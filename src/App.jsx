import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Movements from "./pages/Movements";
import "./App.css";

export default function App() {
    const [view, setView] = useState("home");
    const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "dark");

    useEffect(() => {
        document.body.className = theme === "light" ? "light" : "";
        localStorage.setItem("theme", theme);
    }, [theme]);

    function toggleTheme() {
        setTheme(theme === "dark" ? "light" : "dark");
    }

  return (
      <div className="app">
          <header className="navbar">
              <div className="logo">
                  📦 Inventario Pro
              </div>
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
                  <button className="theme-toggle" onClick={toggleTheme}>
                      {theme === "dark" ? "🌞" : "🌙"}
                  </button>
                  <button
                      className="nav-btn"
                      onClick={() => {
                          localStorage.removeItem("logged");
                          window.location.reload();
                      }}
                  >
                      🚪 Cerrar sesión
                  </button>
              </nav>
          </header>

          <main className="content">
              {view === "home" ? <Home /> : <Movements />}
          </main>
    </div>
  );
}

import { useState } from "react";
import Home from "./pages/Home";
import Movements from "./pages/Movements";
import Login from "./pages/Login";
import "./App.css";

export default function App() {
    const [page, setPage] = useState("login");
    const [theme, setTheme] = useState("dark");
    const [isAuth, setIsAuth] = useState(false);

    const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

    if (!isAuth) return <Login onLogin={() => setIsAuth(true)} theme={theme} />;

  return (
      <div className={`app ${theme}`}>
          <header className="navbar">
              <div className="logo">📦 Inventario Pro</div>
              <nav>
                  <button
                      className={`nav-btn ${page === "home" ? "active" : ""}`}
                      onClick={() => setPage("home")}
                  >
                      Inventario
                  </button>
                  <button
                      className={`nav-btn ${page === "movements" ? "active" : ""}`}
                      onClick={() => setPage("movements")}
                  >
                      Movimientos
                  </button>
                  <button className="theme-toggle" onClick={toggleTheme}>
                      {theme === "dark" ? "☀️" : "🌙"}
                  </button>
                  <button
                      className="nav-btn"
                      onClick={() => {
                          setIsAuth(false);
                          setPage("login");
                      }}
                  >
                      Cerrar sesión
                  </button>
              </nav>
          </header>

          <main className="content">
              {page === "home" ? <Home /> : <Movements />}
          </main>
    </div>
  );
}

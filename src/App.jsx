import { useState } from "react";
import Home from "./pages/Home";
import Movements from "./pages/Movements";
import "./App.css";

export default function App() {
    const [view, setView] = useState("home");

  return (
      <div className="app">
          <header className="navbar">
              <div className="logo">
                  <span role="img" aria-label="box">📦</span> Inventario Pro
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
              </nav>
          </header>

          <main className="content">
              {view === "home" ? <Home /> : <Movements />}
          </main>
    </div>
  );
}
import { Link, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Movements from "./pages/Movements.jsx";

export default function App() {
  const { pathname } = useLocation();
  return (
    <div>
      <header style={topbar}>
        <nav style={{display:"flex", gap:12}}>
          <Link style={link(pathname === "/")} to="/">Inicio</Link>
          <Link style={link(pathname === "/movimientos")} to="/movimientos">Movimientos</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movimientos" element={<Movements />} />
      </Routes>
    </div>
  );
}

const topbar = { padding:"12px 16px", borderBottom:"1px solid #eee", marginBottom:16 };
const link = (active) => ({ textDecoration:"none", color: active ? "#000" : "#555", fontWeight: active ? 700 : 400 });
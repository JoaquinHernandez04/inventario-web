import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./App.css"; // 🟩 importante mantener el estilo global

// 🟩 Eliminamos BrowserRouter ya que App maneja vistas internas
ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <App /> {/* App ya contiene el login como pantalla inicial */}
    </React.StrictMode>
);
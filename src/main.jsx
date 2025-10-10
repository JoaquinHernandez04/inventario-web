import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import Login from "./pages/Login";
import "./index.css";

function Root() {
    const [logged, setLogged] = useState(localStorage.getItem("logged") === "true");

    return logged ? (
        <App />
    ) : (
        <Login onLogin={() => setLogged(true)} />
    );
}

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <Root />
    </React.StrictMode>
);

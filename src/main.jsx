import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ProveedorCarrito } from "./context/ContextoCarrito";
import { ProveedorTema } from "./context/ContextoTema";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ProveedorTema>
      <ProveedorCarrito>
        <App />
      </ProveedorCarrito>
    </ProveedorTema>
  </React.StrictMode>
);
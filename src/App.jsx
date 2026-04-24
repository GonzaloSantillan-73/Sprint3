import { useContext } from "react";
import { ContextoTema } from "./context/ContextoTema";
import ListaProductos from "./components/ListaProductos";
import Carrito from "./components/Carrito";

function App() {
  const { modoOscuro, cambiarTema } = useContext(ContextoTema);

  const estilosApp = {
    backgroundColor: modoOscuro ? "#222" : "#f4f4f4",
    color: modoOscuro ? "#fff" : "#000",
    minHeight: "100vh",
    padding: "20px",
    textAlign: "center",
    fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  };

  return (
    <div style={estilosApp}>
      <h1>Tienda de Tecnología</h1>
      <button onClick={cambiarTema} style={{ padding: '10px 20px', cursor: 'pointer' }}>
        Activar Modo {modoOscuro ? "Claro" : "Oscuro"}
      </button>
      <hr style={{ margin: '20px 0' }} />
      <ListaProductos />
      <Carrito />
    </div>
  );
}

export default App;
import { useContext } from "react";
import { ContextoCarrito } from "../context/ContextoCarrito";

const Carrito = () => {
  const { carrito, eliminarDelCarrito, actualizarCantidad, precioTotal } = useContext(ContextoCarrito);

  return (
    <div style={{ marginTop: '40px', padding: '20px', borderTop: '2px solid #555' }}>
      <h2>Tu Carrito</h2>
      {carrito.length === 0 ? <p>No hay productos en el carrito.</p> : (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          {carrito.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', padding: '10px', background: 'rgba(120,120,120,0.1)' }}>
              <div>
                <strong>{item.nombre}</strong> - ${item.precio} x {item.cantidad}
              </div>
              <div>
                <button onClick={() => actualizarCantidad(item.id, 1)}> + </button>
                <button onClick={() => actualizarCantidad(item.id, -1)}> - </button>
                <button onClick={() => eliminarDelCarrito(item.id)} style={{ marginLeft: '10px', color: 'red' }}>Eliminar</button>
              </div>
            </div>
          ))}
          <h3 style={{ textAlign: 'right' }}>Total a pagar: ${precioTotal}</h3>
        </div>
      )}
    </div>
  );
};

export default Carrito;
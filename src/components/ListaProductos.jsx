import { useContext } from "react";
import { ContextoCarrito } from "../context/ContextoCarrito";

const productos = [
  {
    id: 1,
    nombre: "Monitor",
    precio: 947,
    img: "https://dummyimage.com/50x50/f4d03f/000"
  },
  {
    id: 2,
    nombre: "Teclado",
    precio: 926,
    img: "https://dummyimage.com/50x50/58d68d/000"
  },
  {
    id: 3,
    nombre: "Mouse",
    precio: 919,
    img: "https://dummyimage.com/50x50/e67e22/fff"
  },
  {
    id: 4,
    nombre: "Gabinete",
    precio: 815,
    img: "https://dummyimage.com/50x50/5dade2/000"
  },
  {
    id: 5,
    nombre: "Belted Trench Coat",
    precio: 1048,
    img: "https://dummyimage.com/50x50/a569bd/fff"
  }
];

const ListaProductos = () => {
  const { agregarAlCarrito } = useContext(ContextoCarrito);

  return (
    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
      {productos.map(prod => (
        <div key={prod.id} style={{ border: '1px solid #888', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
          <img src={prod.img} alt={prod.nombre} style={{ borderRadius: '4px' }} />
          <h3>{prod.nombre}</h3>
          <p>Precio: ${prod.precio}</p>
          <button onClick={() => agregarAlCarrito(prod)}>Agregar al Carrito</button>
        </div>
      ))}
    </div>
  );
};

export default ListaProductos;
import { createContext, useState, useEffect } from "react";

export const ContextoCarrito = createContext();

export const ProveedorCarrito = ({ children }) => {
  // Cargamos el carrito desde LocalStorage
  const [carrito, setCarrito] = useState(() => {
    const guardado = localStorage.getItem("carrito");
    return guardado ? JSON.parse(guardado) : [];
  });

  // Guardar cambios en LocalStorage automáticamente
  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }, [carrito]);

  const agregarAlCarrito = (producto) => {
    setCarrito((prev) => {
      const existe = prev.find((item) => item.id === producto.id);
      if (existe) {
        // Si ya existe, aumentamos cantidad
        return prev.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      // Si es nuevo, lo agregamos
      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  const eliminarDelCarrito = (id) => {
    setCarrito(carrito.filter((item) => item.id !== id));
  };

  const actualizarCantidad = (id, valor) => {
    setCarrito(carrito.map((item) =>
      item.id === id ? { ...item, cantidad: Math.max(1, item.cantidad + valor) } : item
    ));
  };

  const precioTotal = carrito.reduce((total, item) => total + item.precio * item.cantidad, 0);

  return (
    <ContextoCarrito.Provider value={{ carrito, agregarAlCarrito, eliminarDelCarrito, actualizarCantidad, precioTotal }}>
      {children}
    </ContextoCarrito.Provider>
  );
};
import { createContext, useState } from "react";

export const ContextoTema = createContext();

export const ProveedorTema = ({ children }) => {
  const [modoOscuro, setModoOscuro] = useState(false);

  const cambiarTema = () => setModoOscuro(!modoOscuro);

  return (
    <ContextoTema.Provider value={{ modoOscuro, cambiarTema }}>
      {children}
    </ContextoTema.Provider>
  );
};
import { createContext, useState } from "react";

// Creamos el contexto
export const TurnosContext = createContext();

// Proveedor de contexto
export function TurnosProvider({ children }) {
  const [turnos, setTurnos] = useState([]);

  // Función para agregar un turno
  const agregarTurno = (turno) => {
    setTurnos([...turnos, turno]);
  };

  return (
    <TurnosContext.Provider value={{ turnos, agregarTurno }}>
      {children}
    </TurnosContext.Provider>
  );
}

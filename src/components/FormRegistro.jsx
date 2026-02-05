import { useContext,useState } from "react";
import { TurnosContext } from "../context/TurnosContext";

export default function FormRegistro() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [mensaje, setMensaje] = useState("");

  const { agregarTurno } = useContext(TurnosContext);

 const handleSubmit = (e) => {
    e.preventDefault();

    const nuevoTurno = { nombre, email, telefono, fecha, hora };
    agregarTurno(nuevoTurno);

    setMensaje(`¡Turno registrado! ${nombre}, tu turno es el ${fecha} a las ${hora}.`);

    // Limpiar formulario
    setNombre("");
    setEmail("");
    setTelefono("");
    setFecha("");
    setHora("");
  };
  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
      <h1>Registro de Turnos</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} required /><br/><br/>
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required /><br/><br/>
        <input type="tel" placeholder="Teléfono" value={telefono} onChange={e => setTelefono(e.target.value)} required /><br/><br/>
        <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} required /><br/><br/>
        <input type="time" value={hora} onChange={e => setHora(e.target.value)} required /><br/><br/>
        <button type="submit">Registrar turno</button>
      </form>
      {mensaje && <p style={{color: "green", marginTop: "20px"}}>{mensaje}</p>}
    </div>
  );
}

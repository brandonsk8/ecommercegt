import { useEffect, useState } from "react";
import { getSanciones, levantarSancion } from "../api/api";

function DashboardModerador() {
  const [sanciones, setSanciones] = useState([]);

  const cargarSanciones = async () => {
    try {
      const res = await getSanciones();
      setSanciones(res.data);
    } catch (error) {
      console.error("Error al cargar sanciones:", error);
    }
  };

  const handleLevantar = async (id) => {
    await levantarSancion(id);
    cargarSanciones();
  };

  useEffect(() => {
    cargarSanciones();
  }, []);

  return (
    <div className="dashboard">
      <h2>🧩 Panel del Moderador</h2>
      <p>Administra sanciones activas de los usuarios.</p>

      <table className="tabla-productos">
        <thead>
          <tr>
            <th>ID</th>
            <th>Usuario</th>
            <th>Motivo</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {sanciones.map((s) => (
            <tr key={s.id_sancion}>
              <td>{s.id_sancion}</td>
              <td>{s.id_usuario}</td>
              <td>{s.motivo}</td>
              <td>{new Date(s.fecha).toLocaleDateString()}</td>
              <td>{s.estado ? "Activa" : "Resuelta"}</td>
              <td>
                {s.estado && (
                  <button onClick={() => handleLevantar(s.id_sancion)}>
                    Levantar
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DashboardModerador;

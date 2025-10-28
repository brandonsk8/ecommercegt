import { useEffect, useState } from "react";
import { getUsuarios, deleteUsuario, register } from "../api/api";

function DashboardAdmin() {
  const [usuarios, setUsuarios] = useState([]);
  const [nuevo, setNuevo] = useState({ nombre: "", correo: "", contrasena: "", id_rol: 2 });

  const cargarUsuarios = async () => {
    try {
      const res = await getUsuarios();
      setUsuarios(res.data);
    } catch (error) {
      console.error("Error al cargar usuarios:", error);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const handleRegistrar = async () => {
    try {
      await register(nuevo);
      alert("Empleado registrado correctamente");
      cargarUsuarios();
    } catch {
      alert("Error al registrar empleado");
    }
  };

  const handleEliminar = async (id) => {
    await deleteUsuario(id);
    cargarUsuarios();
  };

  return (
    <div className="dashboard">
      <h2>👑 Panel del Administrador</h2>

      <div className="form-container">
        <h3>Registrar nuevo empleado</h3>
        <input
          placeholder="Nombre"
          onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
        />
        <input
          placeholder="Correo"
          onChange={(e) => setNuevo({ ...nuevo, correo: e.target.value })}
        />
        <input
          placeholder="Contraseña"
          type="password"
          onChange={(e) => setNuevo({ ...nuevo, contrasena: e.target.value })}
        />
        <select onChange={(e) => setNuevo({ ...nuevo, id_rol: e.target.value })}>
          <option value="2">Moderador</option>
          <option value="3">Logística</option>
        </select>
        <button className="btn-primary" onClick={handleRegistrar}>
          Registrar
        </button>
      </div>

      <table className="tabla-productos">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Rol</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((u) => (
            <tr key={u.id_usuario}>
              <td>{u.id_usuario}</td>
              <td>{u.nombre}</td>
              <td>{u.correo}</td>
              <td>{u.id_rol}</td>
              <td>
                <button onClick={() => handleEliminar(u.id_usuario)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DashboardAdmin;

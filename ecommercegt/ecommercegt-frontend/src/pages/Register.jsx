import { useState } from "react";
import { register } from "../api/api";
import { useNavigate } from "react-router-dom";
import "../pages/Auth.css";

function Register() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await register({ nombre, correo, contrasena, id_rol: 1 });
      alert("Registro exitoso. Inicia sesión ahora.");
      navigate("/login");
    } catch (error) {
      alert(" Error al registrar usuario.");
      console.error(error);
    }
  };

  return (
    <div className="auth-container">
      <h2>Crear cuenta</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Contraseña"
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary">
          Registrarme
        </button>
      </form>
    </div>
  );
}

export default Register;

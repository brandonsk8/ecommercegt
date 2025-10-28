import { useState } from "react";
import { login } from "../api/api";
import { useNavigate } from "react-router-dom";
import "../pages/Auth.css";

function Login() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await login(correo, contrasena);
      const data = res.data;

      console.log("✅ Datos del backend:", data);

      // Guarda los datos en localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("rol", data.rol);
      localStorage.setItem("nombre", data.nombre);

      // Redirige según el rol
      switch (data.rol) {
        case 1:
          navigate("/user");
          break;
        case 2:
          navigate("/moderador");
          break;
        case 3:
          navigate("/logistica");
          break;
        case 4:
          navigate("/admin");
          break;
        default:
          navigate("/");
      }
    } catch (error) {
      alert("❌ Credenciales incorrectas o servidor no disponible");
      console.error(error);
    }
  };

  return (
    <div className="auth-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleLogin}>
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
          Ingresar
        </button>
      </form>
    </div>
  );
}

export default Login;

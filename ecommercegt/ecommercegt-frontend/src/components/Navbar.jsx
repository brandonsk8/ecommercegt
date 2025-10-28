import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const nombre = localStorage.getItem("nombre");
  const rol = parseInt(localStorage.getItem("rol"));

  // Ocultar el navbar completo en la pantalla de inicio
  const isHome = location.pathname === "/";

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  if (isHome) return null; // No muestra nada en Home.jsx

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2>E-Commerce GT</h2>
      </div>

      <div className="navbar-links">
        {!rol && (
          <>
            <Link to="/">Inicio</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Registro</Link>
          </>
        )}

        {rol === 1 && <Link to="/user">Catálogo</Link>}
        {rol === 2 && <Link to="/moderador">Sanciones</Link>}
        {rol === 3 && <Link to="/logistica">Pedidos</Link>}
        {rol === 4 && <Link to="/admin">Administrar</Link>}

        {rol && (
          <>
            <span className="saludo"> {nombre}</span>
            <button className="logout-btn" onClick={logout}>Cerrar sesión</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

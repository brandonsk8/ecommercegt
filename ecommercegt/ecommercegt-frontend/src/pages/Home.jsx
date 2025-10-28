import { Link, useNavigate } from "react-router-dom";
import "../pages/Home.css";

function Home() {
  const navigate = useNavigate();
  const nombre = localStorage.getItem("nombre");
  const rol = parseInt(localStorage.getItem("rol"));

  const handleAcceso = () => {
    switch (rol) {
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
        navigate("/login");
    }
  };

  return (
    <div className="home-container">
      <div className="overlay"></div>

      <div className="home-content">
        <h1 className="titulo">🛒 Bienvenido a <span>E-Commerce GT</span></h1>
        <p className="subtitulo">
          La mejor plataforma para comprar, vender y administrar tus productos con estilo.
        </p>

        {!rol ? (
          <div className="botones">
            <Link to="/login" className="btn-primary">Iniciar Sesión</Link>
            <Link to="/register" className="btn-secondary">Crear Cuenta</Link>
          </div>
        ) : (
          <div className="botones">
            <p className="saludo">Hola, <strong>{nombre}</strong> 👋</p>
            <button className="btn-primary" onClick={handleAcceso}>
              Ir a mi panel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;

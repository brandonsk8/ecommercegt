import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, rolPermitido }) {
  const token = localStorage.getItem("token");
  const rol = localStorage.getItem("rol");

  // 🔍 Validamos correctamente
  if (!token || !rol) {
    console.warn(" No hay sesión activa, redirigiendo al login...");
    return <Navigate to="/login" replace />;
  }

  const rolInt = parseInt(rol);

  if (rolInt !== rolPermitido) {
    console.warn(`Rol no permitido (${rolInt}), redirigiendo al inicio...`);
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;

import axios from "axios";

const API_URL = "http://localhost:5000"; // tu backend Spring Boot

// Instancia global
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ======================
// AUTENTICACIÓN
// ======================

export const login = (correo, contrasena) =>
  api.post("/auth/login", { correo, contrasena });

export const register = (data) =>
  api.post("/auth/register", data);

// ======================
// PRODUCTOS
// ======================

export const getProductos = () => api.get("/productos");

export const createProducto = (data) =>
  api.post("/productos", data);

// ======================
// USUARIOS / ADMIN
// ======================

export const getUsuarios = () => api.get("/usuarios");
export const deleteUsuario = (id) => api.delete(`/usuarios/${id}`);

// ======================
// LOGÍSTICA / PEDIDOS
// ======================

export const getPedidos = () => api.get("/pedidos");
export const updateEstadoPedido = (id, estado) =>
  api.put(`/pedidos/${id}`, { estado });

// ======================
// MODERADOR / SANCIONES
// ======================

export const getSanciones = () => api.get("/sanciones");
export const levantarSancion = (id) => api.put(`/sanciones/${id}`, { estado: false });

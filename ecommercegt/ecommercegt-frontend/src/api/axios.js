import axios from 'axios';

// 👉 Usa la URL pública de Ngrok (no le pongas / al final)
const API = axios.create({
  baseURL: 'https://sporular-constructively-granville.ngrok-free.dev',
});

export default API;

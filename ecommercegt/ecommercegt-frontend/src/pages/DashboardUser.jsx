import { useEffect, useState } from "react";
import { getProductos } from "../api/api";

function DashboardUser() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const response = await getProductos();
        setProductos(response.data);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      }
    };
    cargarProductos();
  }, []);

  return (
    <div className="dashboard">
      <h2>🛍️ Catálogo de Productos</h2>
      <div className="grid">
        {productos.map((p) => (
          <div className="product-card" key={p.id_producto}>
            <img src={p.imagen} alt={p.nombre} />
            <h3>{p.nombre}</h3>
            <p>{p.descripcion}</p>
            <p><strong>Precio:</strong> Q{p.precio}</p>
            <p><strong>Categoría:</strong> {p.categoria}</p>
            <p><strong>Estado:</strong> {p.estado}</p>
            <button>Agregar al carrito</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardUser;

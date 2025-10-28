import { useEffect, useState } from "react";
import { getPedidos, updateEstadoPedido } from "../api/api";

function DashboardLogistica() {
  const [pedidos, setPedidos] = useState([]);

  const cargarPedidos = async () => {
    try {
      const res = await getPedidos();
      setPedidos(res.data);
    } catch (error) {
      console.error("Error al cargar pedidos:", error);
    }
  };

  const marcarEntregado = async (id) => {
    await updateEstadoPedido(id, "entregado");
    cargarPedidos();
  };

  useEffect(() => {
    cargarPedidos();
  }, []);

  return (
    <div className="dashboard">
      <h2>🚚 Panel de Logística</h2>
      <p>Administra los pedidos en curso y confirma entregas.</p>

      <table className="tabla-productos">
        <thead>
          <tr>
            <th>ID Pedido</th>
            <th>Usuario</th>
            <th>Estado</th>
            <th>Fecha</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((p) => (
            <tr key={p.id_pedido}>
              <td>{p.id_pedido}</td>
              <td>{p.id_usuario}</td>
              <td>{p.estado}</td>
              <td>{new Date(p.fecha_pedido).toLocaleDateString()}</td>
              <td>
                {p.estado === "en curso" && (
                  <button onClick={() => marcarEntregado(p.id_pedido)}>
                    Marcar entregado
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

export default DashboardLogistica;

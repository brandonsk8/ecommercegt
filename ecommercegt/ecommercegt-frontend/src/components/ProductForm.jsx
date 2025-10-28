import { useState, useEffect } from "react";
import axios from "axios";
import API_URL from "../api/api";

function ProductForm({ productoEdit, onSave, onCancel }) {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [categoria, setCategoria] = useState("");
  const [estado, setEstado] = useState("nuevo");

  useEffect(() => {
    if (productoEdit) {
      setNombre(productoEdit.nombre);
      setDescripcion(productoEdit.descripcion);
      setPrecio(productoEdit.precio);
      setStock(productoEdit.stock);
      setCategoria(productoEdit.categoria);
      setEstado(productoEdit.estado);
    }
  }, [productoEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      nombre,
      descripcion,
      precio: parseFloat(precio),
      stock: parseInt(stock),
      categoria,
      estado,
    };

    try {
      if (productoEdit) {
        await axios.put(`${API_URL}/productos/${productoEdit.id_producto}`, data);
        alert("Producto actualizado correctamente ");
      } else {
        await axios.post(`${API_URL}/productos`, data);
        alert("Producto creado correctamente ");
      }
      onSave();
    } catch (error) {
      console.error("Error al guardar producto:", error);
      alert("Error al guardar el producto ");
    }
  };

  return (
    <div className="form-container">
      <h3>{productoEdit ? "Editar Producto" : "Nuevo Producto"}</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <textarea
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Categoría"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
          required
        />
        <select value={estado} onChange={(e) => setEstado(e.target.value)}>
          <option value="nuevo">Nuevo</option>
          <option value="usado">Usado</option>
        </select>

        <div className="form-buttons">
          <button type="submit">Guardar</button>
          <button type="button" onClick={onCancel}>Cancelar</button>
        </div>
      </form>
    </div>
  );
}

export default ProductForm;

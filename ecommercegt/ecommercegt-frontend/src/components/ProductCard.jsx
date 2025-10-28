function ProductCard({ producto }) {
  const addToCart = (prod) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(prod);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(`✅ ${prod.nombre} agregado al carrito`);
  };

  return (
    <div className="product-card">
      <img src={producto.imagen || "https://via.placeholder.com/150"} alt={producto.nombre} />
      <h3>{producto.nombre}</h3>
      <p>{producto.descripcion}</p>
      <p> Q{producto.precio}</p>
      <button onClick={() => addToCart(producto)}>Agregar al carrito</button>
    </div>
  );
}

export default ProductCard;

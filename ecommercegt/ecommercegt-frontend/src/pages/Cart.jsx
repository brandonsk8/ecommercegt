import { useEffect, useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  const removeFromCart = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce((acc, p) => acc + (p.precio || 0), 0);

  return (
    <div className="page">
      <h1>🛒 Tu Carrito</h1>
      {cart.length === 0 ? (
        <p>No hay productos en tu carrito.</p>
      ) : (
        <>
          <ul>
            {cart.map((p, i) => (
              <li key={i}>
                {p.nombre} - Q{p.precio}
                <button onClick={() => removeFromCart(i)}>Eliminar</button>
              </li>
            ))}
          </ul>
          <h3>Total: Q{total}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;

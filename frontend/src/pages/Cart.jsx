import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div style={styles.container}>
        <h2>Your Cart is Empty</h2>
        <Link to="/">Go back to browse books</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Your Cart</h2>
      {cartItems.map((item) => (
        <div key={item.id} style={styles.item}>
          <div style={styles.itemInfo}>
            <strong>{item.title}</strong>
            <p>₹{item.price} each</p>
          </div>
          <div style={styles.qtyControls}>
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
              -
            </button>
            <span style={{ margin: "0 10px" }}>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
              +
            </button>
          </div>
          <div>₹{item.price * item.quantity}</div>
          <button
            onClick={() => removeFromCart(item.id)}
            style={styles.removeBtn}
          >
            Remove
          </button>
        </div>
      ))}

      <h3 style={{ marginTop: 20 }}>Total: ₹{cartTotal}</h3>

      <button style={styles.checkoutBtn} onClick={() => navigate("/checkout")}>
        Proceed to Checkout
      </button>
    </div>
  );
}

const styles = {
  container: { maxWidth: 600, margin: "40px auto" },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #ddd",
  },
  itemInfo: { flex: 2 },
  qtyControls: { display: "flex", alignItems: "center" },
  removeBtn: {
    marginLeft: 10,
    background: "none",
    border: "none",
    color: "red",
    cursor: "pointer",
  },
  checkoutBtn: {
    marginTop: 16,
    padding: "10px 20px",
    fontSize: 16,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 4,
    cursor: "pointer",
  },
};
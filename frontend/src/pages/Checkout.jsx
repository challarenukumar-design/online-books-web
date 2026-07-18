import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { cartItems, cartTotal } = useCart();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  if (cartItems.length === 0) {
    return (
      <div style={styles.container}>
        <h2>Your cart is empty</h2>
      </div>
    );
  }

  const handleContinue = (e) => {
    e.preventDefault();
    // Pass delivery info to Payment page via navigation state
    navigate("/payment", { state: { name, address, phone } });
  };

  return (
    <div style={styles.container}>
      <h2>Checkout</h2>

      <div style={styles.summary}>
        <h3>Order Summary</h3>
        {cartItems.map((item) => (
          <div key={item.id} style={styles.row}>
            <span>
              {item.title} x {item.quantity}
            </span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
        <div style={{ ...styles.row, fontWeight: "bold", marginTop: 8 }}>
          <span>Total</span>
          <span>₹{cartTotal}</span>
        </div>
      </div>

      <h3>Delivery Details</h3>
      <form onSubmit={handleContinue} style={styles.form}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Continue to Payment
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: 500, margin: "40px auto" },
  summary: {
    background: "#f5f5f5",
    padding: 16,
    borderRadius: 6,
    marginBottom: 20,
  },
  row: { display: "flex", justifyContent: "space-between", padding: "4px 0" },
  form: { display: "flex", flexDirection: "column", gap: 12 },
  input: { padding: 10, fontSize: 16, borderRadius: 4, border: "1px solid #ccc" },
  button: {
    padding: 10,
    fontSize: 16,
    borderRadius: 4,
    border: "none",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer",
  },
};
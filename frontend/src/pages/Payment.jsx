import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";

export default function Payment() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const navigate = useNavigate();
  const location = useLocation();

  const [method, setMethod] = useState("UPI");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [processing, setProcessing] = useState(false);

  if (cartItems.length === 0) {
    return (
      <div style={styles.container}>
        <h2>Nothing to pay for — your cart is empty</h2>
      </div>
    );
  }

  const handlePay = (e) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate a short processing delay, like a real payment gateway
    setTimeout(() => {
      const order = placeOrder({
        items: cartItems,
        total: cartTotal,
        paymentMethod: method,
      });

      clearCart();
      setProcessing(false);
      navigate(`/order-summary/${order.orderId}`);
    }, 1200);
  };

  return (
    <div style={styles.container}>
      <h2>Payment</h2>
      <p>Total to pay: <strong>₹{cartTotal}</strong></p>

      <form onSubmit={handlePay} style={styles.form}>
        <label>Select Payment Method</label>
        <div style={styles.methods}>
          {["UPI", "Credit Card", "Debit Card", "COD"].map((m) => (
            <label key={m} style={styles.methodOption}>
              <input
                type="radio"
                name="method"
                value={m}
                checked={method === m}
                onChange={() => setMethod(m)}
              />
              {m === "COD" ? "Cash on Delivery" : m}
            </label>
          ))}
        </div>

        {method === "UPI" && (
          <input
            type="text"
            placeholder="Enter UPI ID (e.g. name@upi)"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            required
            style={styles.input}
          />
        )}

        {(method === "Credit Card" || method === "Debit Card") && (
          <>
            <input
              type="text"
              placeholder="Card Number"
              value={cardNumber}
              onChange={(e) => setCardNumber(e.target.value)}
              maxLength={16}
              required
              style={styles.input}
            />
            <div style={{ display: "flex", gap: 10 }}>
              <input
                type="text"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                required
                style={{ ...styles.input, flex: 1 }}
              />
              <input
                type="password"
                placeholder="CVV"
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                maxLength={3}
                required
                style={{ ...styles.input, flex: 1 }}
              />
            </div>
          </>
        )}

        {method === "COD" && (
          <p style={{ color: "#555" }}>
            Pay in cash when your order is delivered.
          </p>
        )}

        <button type="submit" disabled={processing} style={styles.button}>
          {processing ? "Processing Payment..." : `Pay ₹${cartTotal}`}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: 500, margin: "40px auto" },
  form: { display: "flex", flexDirection: "column", gap: 12, marginTop: 16 },
  methods: { display: "flex", flexDirection: "column", gap: 8, marginBottom: 10 },
  methodOption: { display: "flex", alignItems: "center", gap: 8 },
  input: { padding: 10, fontSize: 16, borderRadius: 4, border: "1px solid #ccc" },
  button: {
    padding: 12,
    fontSize: 16,
    borderRadius: 4,
    border: "none",
    background: "#16a34a",
    color: "#fff",
    cursor: "pointer",
  },
};
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useOrders } from "../context/OrderContext";

export default function OrderSummary() {
  const { orderId } = useParams();
  const { getOrderById } = useOrders();
  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div style={styles.container}>
        <h2>Order not found</h2>
        <Link to="/">Go home</Link>
      </div>
    );
  }

  const isSuccess = order.paymentStatus === "Success";

  return (
    <div style={styles.container}>
      <div style={styles.statusBox(isSuccess)}>
        <h2>{isSuccess ? "✅ Payment Successful" : "🕒 Order Placed (Payment Pending)"}</h2>
        <p>Transaction ID: <strong>{order.transactionId}</strong></p>
      </div>

      <h3>Order Summary</h3>
      <p>Order ID: <strong>{order.orderId}</strong></p>
      <p>Payment Method: {order.paymentMethod}</p>
      <p>Order Status: {order.orderStatus}</p>
      <p>Date: {new Date(order.date).toLocaleString()}</p>

      <div style={styles.items}>
        {order.items.map((item) => (
          <div key={item.id} style={styles.row}>
            <span>{item.title} x {item.quantity}</span>
            <span>₹{item.price * item.quantity}</span>
          </div>
        ))}
        <div style={{ ...styles.row, fontWeight: "bold", marginTop: 8 }}>
          <span>Total Paid</span>
          <span>₹{order.total}</span>
        </div>
      </div>

      <div style={{ marginTop: 20 }}>
        <Link to="/orders">View Order History</Link> &nbsp;|&nbsp;{" "}
        <Link to="/">Continue Shopping</Link>
      </div>
    </div>
  );
}

const styles = {
  container: { maxWidth: 500, margin: "40px auto" },
  statusBox: (success) => ({
    background: success ? "#dcfce7" : "#fef9c3",
    padding: 16,
    borderRadius: 6,
    marginBottom: 20,
  }),
  items: {
    background: "#f5f5f5",
    padding: 16,
    borderRadius: 6,
    marginTop: 16,
  },
  row: { display: "flex", justifyContent: "space-between", padding: "4px 0" },
};
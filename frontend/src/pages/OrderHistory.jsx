import React from "react";
import { Link } from "react-router-dom";
import { useOrders } from "../context/OrderContext";

export default function OrderHistory() {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <div style={styles.container}>
        <h2>No orders yet</h2>
        <Link to="/">Go browse books</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2>Your Order History</h2>
      {orders.map((order) => (
        <Link
          to={`/order-summary/${order.orderId}`}
          key={order.orderId}
          style={styles.card}
        >
          <div style={styles.row}>
            <strong>{order.orderId}</strong>
            <span>{order.orderStatus}</span>
          </div>
          <div style={styles.row}>
            <span>{new Date(order.date).toLocaleDateString()}</span>
            <span>₹{order.total}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

const styles = {
  container: { maxWidth: 500, margin: "40px auto" },
  card: {
    display: "block",
    background: "#f5f5f5",
    padding: 14,
    borderRadius: 6,
    marginBottom: 10,
    textDecoration: "none",
    color: "#000",
  },
  row: { display: "flex", justifyContent: "space-between", padding: "2px 0" },
};
import React, { createContext, useState, useContext } from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState(() => {
    const stored = localStorage.getItem("orders");
    return stored ? JSON.parse(stored) : [];
  });

  const saveOrders = (updated) => {
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  const generateTransactionId = () => {
    return "TXN" + Date.now() + Math.floor(Math.random() * 1000);
  };

  const generateOrderId = () => {
    return "ORD" + Date.now();
  };

  // items = cart items, total = amount, paymentMethod = "UPI" | "Credit Card" | "Debit Card" | "COD"
  const placeOrder = ({ items, total, paymentMethod }) => {
    const orderId = generateOrderId();
    const transactionId = generateTransactionId();

    // Simulate payment: COD always "pending", others "success"
    const paymentStatus = paymentMethod === "COD" ? "Pending" : "Success";

    const newOrder = {
      orderId,
      transactionId,
      items,
      total,
      paymentMethod,
      paymentStatus,
      orderStatus: paymentStatus === "Success" ? "Confirmed" : "Awaiting Payment",
      date: new Date().toISOString(),
    };

    const updated = [newOrder, ...orders];
    saveOrders(updated);

    return newOrder;
  };

  const getOrderById = (orderId) => {
    return orders.find((o) => o.orderId === orderId);
  };

  return (
    <OrderContext.Provider value={{ orders, placeOrder, getOrderById }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  return useContext(OrderContext);
}
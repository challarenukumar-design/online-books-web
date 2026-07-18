import React from "react";
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { CartProvider, useCart } from "./context/CartContext";
import { OrderProvider } from "./context/OrderContext";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import OrderSummary from "./pages/OrderSummary";
import OrderHistory from "./pages/OrderHistory";

const sampleBooks = [
  { id: "b1", title: "The Alchemist", price: 299, image: "https://covers.openlibrary.org/b/isbn/0061122416-L.jpg" },
  { id: "b2", title: "Atomic Habits", price: 399, image: "https://covers.openlibrary.org/b/isbn/0735211299-L.jpg" },
  { id: "b3", title: "1984", price: 249, image: "https://covers.openlibrary.org/b/isbn/0451524934-L.jpg" },
  { id: "b4", title: "To Kill a Mockingbird", price: 349, image: "https://covers.openlibrary.org/b/isbn/0060935464-L.jpg" },
  { id: "b5", title: "The Great Gatsby", price: 279, image: "https://covers.openlibrary.org/b/isbn/0743273567-L.jpg" },
  { id: "b6", title: "Sapiens", price: 449, image: "https://covers.openlibrary.org/b/isbn/0062316095-L.jpg" },
  { id: "b7", title: "The Hobbit", price: 329, image: "https://covers.openlibrary.org/b/isbn/0547928227-L.jpg" },
  { id: "b8", title: "Think and Grow Rich", price: 199, image: "https://covers.openlibrary.org/b/isbn/1585424331-L.jpg" },
  { id: "b9", title: "Rich Dad Poor Dad", price: 299, image: "https://covers.openlibrary.org/b/isbn/1612680194-L.jpg" },
  { id: "b10", title: "The Power of Habit", price: 349, image: "https://covers.openlibrary.org/b/isbn/081298160X-L.jpg" },
];

function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="navbar">
      <Link to="/" className="navbar-brand">📚 Reading Room</Link>
      <div className="navbar-links">
        {user ? (
          <>
            <Link to="/cart">Cart ({cartCount})</Link>
            <Link to="/orders">Orders</Link>
            <span className="muted" style={{ color: "#f2ede1" }}>Hi, {user.name}</span>
            <button onClick={handleLogout} className="btn-sm btn-outline" style={{ color: "#f2ede1", borderColor: "#f2ede1" }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </div>
  );
}

function Home() {
  const { user } = useAuth();
  const { addToCart } = useCart();

  return (
    <div className="page-wide">
      <h1>Welcome to Reading Room</h1>
      <p>Discover your next favorite book.</p>

      {user ? (
        <>
          <h3 className="mt-24">Featured Books</h3>
          <div className="book-grid">
            {sampleBooks.map((book) => (
              <div key={book.id} className="book-card">
                <img src={book.image} alt={book.title} className="book-cover" />
                <div className="book-info">
                  <div className="book-title">{book.title}</div>
                  <div className="book-price">₹{book.price}</div>
                </div>
                <button className="btn btn-primary" onClick={() => addToCart(book)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="mt-16">
          <Link to="/login">Login</Link> or <Link to="/register">create an account</Link> to start browsing.
        </p>
      )}
    </div>
  );
}

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

function AppLayout() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
        <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
        <Route path="/payment" element={<PrivateRoute><Payment /></PrivateRoute>} />
        <Route path="/order-summary/:orderId" element={<PrivateRoute><OrderSummary /></PrivateRoute>} />
        <Route path="/orders" element={<PrivateRoute><OrderHistory /></PrivateRoute>} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <OrderProvider>
          <BrowserRouter>
            <AppLayout />
          </BrowserRouter>
        </OrderProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar/NavBar";
import Home from "./pages/Home";
import Hombres from "./pages/Hombres";
import Mujeres from "./pages/Mujeres";
import Ofertas from "./pages/Ofertas";
import "./App.css";

// --- Pedido Flash Integration ---
import { CartProvider, useCart } from "./context/CartContext";
import Products from "./components/Products";
import Cart from "./components/Cart";

// 🔹 Componente del botón del carrito
const CartButton = () => {
  const { cart } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          top: 20,
          right: 20,
          background: "#ff9900",
          color: "white",
          padding: "10px 15px",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          zIndex: 1000,
        }}
      >
        🛒 Carrito ({cart.reduce((sum, item) => sum + item.qty, 0)})
      </button>
      <Cart open={open} onClose={() => setOpen(false)} />
    </>
  );
};

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <NavBar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hombres" element={<Hombres />} />
            <Route path="/mujeres" element={<Mujeres />} />
            <Route path="/ofertas" element={<Ofertas />} />
            <Route path="*" element={<h2>Página no encontrada</h2>} />
          </Routes>

          {/* --- NUEVA SECCIÓN: productos desde Fake Store API --- */}
          <section style={{ marginTop: "40px" }}>
            <h2 style={{ textAlign: "center" }}>Productos destacados</h2>
            <Products />
          </section>
        </div>

        {/* Botón del carrito flotante */}
        <CartButton />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;

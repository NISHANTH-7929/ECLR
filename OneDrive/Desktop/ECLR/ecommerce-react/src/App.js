import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import productsData from './data/products';
import Header from './components/Header';
import ProductList from './components/ProductList';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(p => p.id !== id));
  };

  const placeOrder = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div>
      <Header cartCount={cartCount} />
      <Routes>
        <Route path="/" element={(
          <div className="container">
            <h1>Welcome to SimpleShop</h1>
            <ProductList products={productsData} onAdd={addToCart} />
          </div>
        )} />
        <Route path="/cart" element={<CartPage cart={cart} onRemove={removeFromCart} />} />
        <Route path="/checkout" element={<CheckoutPage cart={cart} onPlaceOrder={placeOrder} />} />
      </Routes>
    </div>
  );
}

export default App;

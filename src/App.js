import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import productsData from './data/products';
import Header from './components/Header';
import ProductList from './components/ProductList';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState(productsData);

  const addToCart = (product) => {
    if (product.stock <= 0) return;

    setProducts(prev => prev.map(p =>
      p.id === product.id ? { ...p, stock: p.stock - 1 } : p
    ));

    setCart(prev => {
      const existing = prev.find(p => p.id === product.id);
      if (existing) {
        return prev.map(p => p.id === product.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    const item = cart.find(p => p.id === id);
    if (item) {
      setProducts(prev => prev.map(p =>
        p.id === id ? { ...p, stock: p.stock + item.qty } : p
      ));
    }
    setCart(prev => prev.filter(p => p.id !== id));
  };

  const incrementQty = (id) => {
    const product = products.find(p => p.id === id);
    if (!product || product.stock <= 0) return;

    setProducts(prev => prev.map(p =>
      p.id === id ? { ...p, stock: p.stock - 1 } : p
    ));
    setCart(prev => prev.map(p => p.id === id ? { ...p, qty: p.qty + 1 } : p));
  };

  const decrementQty = (id) => {
    const cartItem = cart.find(p => p.id === id);
    if (!cartItem) return;

    if (cartItem.qty === 1) {
      removeFromCart(id);
      return;
    }

    setProducts(prev => prev.map(p =>
      p.id === id ? { ...p, stock: p.stock + 1 } : p
    ));
    setCart(prev => prev.map(p => p.id === id ? { ...p, qty: p.qty - 1 } : p));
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
            <ProductList products={products} onAdd={addToCart} />
          </div>
        )} />
        <Route path="/cart" element={<CartPage cart={cart} onRemove={removeFromCart} onIncrement={incrementQty} onDecrement={decrementQty} />} />
        <Route path="/checkout" element={<CheckoutPage cart={cart} onPlaceOrder={placeOrder} />} />
      </Routes>
    </div>
  );
}

export default App;

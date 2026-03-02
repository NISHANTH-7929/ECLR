import React from 'react';
import { Link } from 'react-router-dom';

export default function Header({ cartCount }) {
  return (
    <header className="header">
      <div className="container">
        <div className="nav">
          <div className="logo">SimpleShop</div>
          <nav>
            <Link to="/">Home</Link>
            {' '}|{' '}
            <Link to="/cart">Cart ({cartCount})</Link>
            {' '}|{' '}
            <Link to="/checkout">Checkout</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CheckoutPage({ cart, onPlaceOrder }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  const total = cart.reduce((s, item) => s + item.price * item.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    onPlaceOrder();
    alert('Order placed. Thank you!');
    navigate('/');
  };

  return (
    <div className="container">
      <h2>Checkout</h2>
      <div className="cart-list">
        {cart.length === 0 ? (
          <div>Your cart is empty</div>
        ) : (
          <div>
            <div className="small">Order total: {total.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</div>
            <form onSubmit={handleSubmit} style={{marginTop:12}}>
              <div className="form-row">
                <label className="small">Name</label>
                <input value={name} onChange={e=>setName(e.target.value)} required style={{width:'100%',padding:8}} />
              </div>
              <div className="form-row">
                <label className="small">Address</label>
                <textarea value={address} onChange={e=>setAddress(e.target.value)} required style={{width:'100%',padding:8}} />
              </div>
              <button className="btn" type="submit">Place Order</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

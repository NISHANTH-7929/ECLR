import React from 'react';

export default function CartPage({ cart, onRemove }) {
  const total = cart.reduce((s, item) => s + item.price * item.qty, 0);

  return (
    <div className="container">
      <h2>Cart</h2>
      <div className="cart-list">
        {cart.length === 0 && <div>Your cart is empty</div>}
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image || 'https://via.placeholder.com/80'} alt={item.name} style={{width:80,height:60,objectFit:'contain'}} />
            <div style={{flex:1}}>
              <div>{item.name}</div>
              <div className="small">{item.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })} x {item.qty}</div>
            </div>
            <div>
              <button className="btn secondary" onClick={() => onRemove(item.id)}>Remove</button>
            </div>
          </div>
        ))}
        <div className="total">Total: {total.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</div>
      </div>
    </div>
  );
}

import React from 'react';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <img src={product.image || 'https://via.placeholder.com/320x180?text=Product'} alt={product.name} />
      <div className="title">{product.name}</div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:8}}>
        <div className="price">{product.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</div>
        <button className="btn" onClick={() => onAdd(product)}>Add</button>
      </div>
    </div>
  );
}

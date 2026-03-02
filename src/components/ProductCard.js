import React from 'react';

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card">
      <img src={product.image || 'https://via.placeholder.com/320x180?text=Product'} alt={product.name} />
      <div className="title">{product.name}</div>
      <div className="price" style={{marginTop:8}}>Price: {product.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</div>
      <div style={{textAlign:'center',marginTop:8}}>
        <button className="btn" onClick={() => onAdd(product)}>Add to cart</button>
      </div>
    </div>
  );
}

import React from 'react';

export default function ProductCard({ product, onAdd }) {
  const isOutOfStock = product.stock <= 0;

  return (
    <div className="card">
      <img src={product.image || 'https://via.placeholder.com/320x180?text=Product'} alt={product.name} />
      <div className="card-content">
        <div className="title">{product.name}</div>
        <div className="price">{product.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</div>
        <div className={`stock-text ${isOutOfStock ? 'out-of-stock' : ''}`}>
          {isOutOfStock ? 'Out of Stock' : `Stock: ${product.stock}`}
        </div>
        <button
          className="btn"
          onClick={() => onAdd(product)}
          disabled={isOutOfStock}
          style={isOutOfStock ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}

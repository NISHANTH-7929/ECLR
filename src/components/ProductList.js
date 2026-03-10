import React, { useState } from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ products, onAdd }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div>
      <div className="categories" style={{ marginBottom: '24px' }}>
        {categories.map(category => (
          <button
            key={category}
            className="btn"
            onClick={() => setSelectedCategory(category)}
            style={{
              width: 'auto',
              padding: '8px 16px',
              ...(selectedCategory !== category && {
                background: 'transparent',
                color: '#333',
                border: '1px solid #ccc'
              })
            }}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="products-grid">
        {filteredProducts.map(p => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </div>
  );
}

import React from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ products, onAdd }) {
  return (
    <div>
      <div className="products-grid">
        {products.map(p => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} />
        ))}
      </div>
    </div>
  );
}

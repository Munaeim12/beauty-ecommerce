import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, loading, onProductClick, onAddToCart }) => {
  if (loading) {
    return (
      <div className="product-grid">
        {[1,2,3,4,5,6,7,8].map((i) => (
          <div key={i} className="loading-card">
            <div style={{ 
              height: 200, 
              background: '#f1f5f9', 
              borderRadius: 'var(--radius-sm)', 
              marginBottom: 20 
            }}></div>
            <div style={{ 
              height: 20, 
              background: '#f1f5f9', 
              borderRadius: 'var(--radius-sm)', 
              marginBottom: 10, 
              width: '80%' 
            }}></div>
            <div style={{ 
              height: 20, 
              background: '#f1f5f9', 
              borderRadius: 'var(--radius-sm)', 
              width: '60%' 
            }}></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          index={index}
          onClick={() => onProductClick(product)}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
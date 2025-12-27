import React from 'react';
import ProductItem from './ProductItem';
import './ProductList.css';

const ProductList = ({ products, onDelete }) => {
  return (
    <div className="product-list-container">
      <h1 className="section-title">Наши продукты</h1>
      <p className="section-subtitle">Двойной клик для удаления товара</p>
      
      <div className="product-list">
        {products.map(product => (
          <ProductItem 
            key={product.id} 
            product={product}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
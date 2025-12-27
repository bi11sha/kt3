import React, { useState } from 'react';
import Stars from './Stars';
import './ProductItem.css';

function ProductItem({ product, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDoubleClick = () => {
    setIsDeleting(true);
    setTimeout(() => {
      if (window.confirm(`Удалить "${product.title}" из каталога?`)) {
        onDelete(product.id);
      } else {
        setIsDeleting(false);
      }
    }, 100);
  };

  return (
    <div 
      className={`product-item ${isDeleting ? 'deleting' : ''}`} 
      onDoubleClick={handleDoubleClick}
    >
      <div className="delete-icon" title="Двойной клик для удаления">
        <i className="fa fa-trash"></i>
      </div>

      <div className="product-image-wrapper">
        <img 
          src={product.thumbnail} 
          alt={product.title}
          className="product-image"
        />
        {product.discountPercentage > 0 && (
          <div className="product-badge">-{product.discountPercentage.toFixed(0)}%</div>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-brand">{product.brand || 'No Brand'}</p>
        
        <div className="product-rating">
          <Stars rating={product.rating} />
          <span className="rating-value">{product.rating}</span>
        </div>

        <div className="product-description">
          {product.description?.substring(0, 80)}...
        </div>

        <div className="product-footer">
          <div className="product-price">
            <span className="price-current">${product.price}</span>
            {product.discountPercentage > 0 && (
              <span className="price-old">
                ${(product.price / (1 - product.discountPercentage / 100)).toFixed(0)}
              </span>
            )}
          </div>
          
          <button className="buy-button" onClick={(e) => e.stopPropagation()}>
            <i className="fa fa-shopping-cart"></i>
            <span>Купить</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
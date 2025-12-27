import React from 'react';
import './Stars.css';

const Stars = ({ rating }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="stars-container">
      {[...Array(fullStars)].map((_, index) => (
        <span key={`full-${index}`} className="fa fa-star active"></span>
      ))}
      
      {hasHalfStar && (
        <span className="fa fa-star-half-o active"></span>
      )}
      
      {[...Array(emptyStars)].map((_, index) => (
        <span key={`empty-${index}`} className="fa fa-star"></span>
      ))}
    </div>
  );
};

export default Stars;
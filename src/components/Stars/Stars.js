import React from 'react';
import './Stars.scss';

const Stars = ({ rating, total }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 > 0; 
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="stars">
      {[...Array(fullStars)].map((_, i) => (
        <i key={`full-${i}`} className="fa-solid fa-star"></i>
      ))}

      {halfStar && <i className="fa-solid fa-star-half-stroke"></i>}
      
      {[...Array(emptyStars)].map((_, i) => (
        <i key={`empty-${i}`} className="fa-regular fa-star"></i>
      ))}

      {total !== undefined && (
        <span className="reviews-count">({total})</span>
      )}
    </div>
  );
};

export default Stars;
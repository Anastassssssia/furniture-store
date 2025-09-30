import React, { useState } from 'react';
import Stars from '../Stars/Stars';
import './ProductDetails.scss';

const ProductTabs = ({product, reviews}) => {
  const [activeTab, setActiveTab] = useState("description");

  return (
    <div className='product-info'>
      <div className='product-tabs'>
        <button type='button' onClick={() => setActiveTab("description")}
            className={activeTab === "description" ? 'tab-item active' : 'tab-item'}
        >
            Опис
        </button>
        <button type='button' onClick={() => setActiveTab("specs")}
            className={activeTab === "specs" ? 'tab-item active' : 'tab-item'}
        >
            Характеристики
        </button>
        <button type='button' onClick={() => setActiveTab("reviews")}
            className={activeTab === "reviews" ? 'tab-item active' : 'tab-item'}
        >
            Відгуки
        </button>
      </div>

      <div className='product-content'>
        {activeTab === "description" && (
            <p>{product?.description}</p>
        )}

        {activeTab === "specs" && product.specs && (
          <table className="product-specs">
            <tbody>
              {product.specs.map((spec, index) => (
                <tr key={index}>
                  <td className="spec-name">{spec.name}</td>
                  <td className="spec-value">{spec.value}</td>
                </tr>
                ))}
              </tbody>
          </table>
        )}

        {activeTab === "reviews" && (
          <div className='product-reviews'>
            <div className='product-reviews-ratings'>
              Оцінка користувачів {product?.rating?.average} із 5<i className="fa-solid fa-star"></i> на основі {" "} {product?.rating?.totalReviews} відгуків

              {[5, 4, 3, 2, 1].map((stars) => {
                const count = product?.rating?.distribution?.[stars] || 0;
                const percent = (count / product.rating.totalReviews) * 100;

                return (
                <div key={stars} className="rating">
                  <span className="rating-stars">{stars} <i className="fa-solid fa-star"></i></span>
                  <div className="rating-bar">
                    <div className="rating-bar-fill" style={{ width: `${percent}%` }}></div>
                  </div>
                  <span className="rating-count">{count}</span>
                </div>
                );
              })}

              <button type='button' className='btn-comment'>
                Написати відгук
              </button>
            </div>

            <div className='product-reviews-comments'>
              {reviews.length > 0 ? (reviews.map((r) => (
                <div className='comment'>
                  <div className='comment-rating'>
                    <Stars rating={r.rating} />
                    <span>{r.date}</span>
                  </div>

                  <div className='comment-text'>
                    <h3>{r?.author}</h3>
                    <p>{r.comment}</p>
                  </div>
                </div>
              ))
              ) : (
              <p>Поки немає відгуків</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
};

export default ProductTabs;
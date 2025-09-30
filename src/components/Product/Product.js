import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { addToCart, setCartMessageOn } from '../../store/cartSlice';
import { formatPrice } from '../../utils/helpers';
import './Product.scss';

const Product = ({product}) => {
  const dispatch = useDispatch();

  const addToCartHandler = (e) => {
    e.preventDefault();
    let totalPrice = product?.price;
  
    dispatch(addToCart({
      ...product, 
      quantity: 1, 
      totalPrice, 
    }));
    dispatch(setCartMessageOn(true));
  };

  return (
    <Link to = {`/product/${product?.id}`} key = {product?.id}>
      <div className='product-item'>
        <div className='product-item-img'>
          <img className='img-cover' src = {product?.images[0]} alt = {product.title} />
        </div>

        <div className='product-item-info'>
          <div className='info-l'>
            <div className='product-subtitle'>
              {product?.category}
            </div>
            <div className='product-title'>
            {product?.title}
            </div>

            <div className='price'>
              <span >
                {formatPrice(product?.price)}
              </span>
              {/* <span className='old-price'>
                {formatPrice(product?.price)}
              </span>
              <span className='new-price'>
                {formatPrice(product?.discountedPrice)}
              </span> */}
            </div>
          </div>
          
          <div className='info-r'>
            <button type='button' className='btn-add' onClick={addToCartHandler}>
              <i className='fa-solid fa-cart-shopping'></i>
            </button>
          </div>
          
        </div>
      </div>
    </Link>
  )
};

export default Product;
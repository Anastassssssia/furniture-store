import React, { useState } from 'react';
import { useDispatch } from "react-redux";
import { addToCart, setCartMessageOn } from '../../store/cartSlice';
import { formatPrice } from '../../utils/helpers';
import {store, new_post, ukr_post} from '../../utils/images';
import Stars from '../Stars/Stars';
import './ProductDetails.scss';

const ProductDetails = ({product, quantity, setQuantity}) => {
  const dispatch = useDispatch();
  const [city, setSity] = useState('Одеса');

  const increaseQty = () => {
    setQuantity((prevQty) => {
      let tempQty = prevQty + 1;
      if(tempQty > product?.stock) tempQty = product?.stock;
      return tempQty;
    })
  }

  const decreaseQty = () => {
    setQuantity((prevQty) => {
      let tempQty = prevQty - 1;
      if(tempQty < 1) tempQty = 1;
      return tempQty;
    })
  }

  const handleCityChange = (e) => {
    setSity(e.target.value);
  };

  const addToCartHandler = (product) => {
    let totalPrice = quantity * product?.price;

    dispatch(addToCart({
      ...product, 
      quantity, 
      totalPrice, 
    }));
    dispatch(setCartMessageOn(true));
  }

  return (
    <div className='product-details'>
        <div className='product-header'>
            <div className='product-header-box'>
                <div className='title'>{product?.title}</div>
                
                <div className='rating'>
                    {product?.rating && (
                    <Stars 
                        rating={product.rating.average} 
                        total={product.rating.totalReviews} 
                    />
                    )}
                </div>
            </div>

            <div className='price'>
                {formatPrice(product?.price)}
            </div>
        </div>

        <div className='product-buy'>
          <div className='qty'>
            {(product?.stock === 0) ? 
              <div className='qty-error'>немає в наявності</div> 
            : <>
              <button 
                type='button' className='btn-qty' 
                onClick={() => decreaseQty()} disabled={product?.stock === 0}
              >
                  <i className='fas fa-minus'></i>
              </button>

              <div className='qty-value'>
                {quantity}
              </div>

              <button 
                type='button' className={`btn-qty ${quantity >= product?.stock ? 'btn-qty-disabled' : ''}`} 
                onClick={() => increaseQty()} disabled={product?.stock === 0 || quantity >= product?.stock}
              >
                  <i className='fas fa-plus'></i>
              </button>
            </>}
          </div>

            <button 
              type='button' className={`btn-add ${product?.stock === 0 ? 'btn-add-disabled' : ''}`}
              onClick={() => addToCartHandler(product)} disabled={product?.stock === 0}
            >
                <i className='fas fa-shopping-cart'></i>
                <span className='btn-text' >
                    Додати до кошика
                </span>
            </button>
        </div>

        <div className='product-delivery'>
            <div className='delivery-city'>
                <h4>Доставка в</h4>
                <select value={city} onChange={handleCityChange} className='city-select'>
                    <option value = "Одеса">Одесу</option>
                    <option value = "Київ">Київ</option>
                    <option value = "Львів">Львів</option>
                    <option value = "Дніпро">Дніпро</option>
                </select>
            </div>
            <table className="delivery-price">
              <thead>
                <tr>
                  <th>Спосіб доставки</th>
                  <th>Ціна</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="delivery-box">
                    <img src={store} className="img-delivery" alt="Самовивіз" />
                    <span>Самовивіз з магазину</span>
                  </td>
                  <td>Безкоштовно</td>
                </tr>
                <tr>
                  <td className="delivery-box">
                    <img src={new_post} className="img-delivery" alt="Нова пошта" />
                    <span>Нова пошта</span>
                  </td>
                  <td>За тарифами перевізника</td>
                </tr>
                <tr>
                  <td className="delivery-box">
                    <img src={ukr_post} className="img-delivery" alt="Укрпошта" />
                    <span>Укрпошта</span>
                  </td>
                  <td>За тарифами перевізника</td>
                </tr>
              </tbody>
            </table>

        </div>
    </div>
  )
};

export default ProductDetails;
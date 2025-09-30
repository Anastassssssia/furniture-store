import React from 'react';
import { Link } from 'react-router-dom';
import { shopping_cart } from '../../utils/images';
import { formatPrice } from '../../utils/helpers';
import './CartModal.scss';

const CartModal = ({carts}) => {
  return (
    <div className='cart-modal'>
        <h5 className='cart-modal-title'>
            Нещодавно додані товари
        </h5>

        {
          (carts?.length > 0) ? (
          <div className='cart-modal-list'>
            {
              carts.map(cart => {
                return (
                  <div className='cart-modal-item' key={cart.id}>
                    <div className='cart-modal-item-img'>
                      <Link to={`/product/${cart?.id}`}>
                        <img src = {cart?.images?.[0]} alt='' className='img-cover' />
                      </Link>
                    </div>
                    <div className='cart-modal-item-text'>
                      <Link to={`/product/${cart?.id}`}>
                        <h4>{cart?.title}</h4>
                        <span>{formatPrice(cart?.price)}</span>
                      </Link>
                      
                    </div>
                  </div>
                )
              })
            }
            <button type='button' className='btn-shop'>
              Переглянути кошик
            </button>
          </div>) : (
            <div className='cart-modal-empty'>
                <img src = {shopping_cart} alt=''/>
                <h6>Поки що немає товарів</h6>
            </div>
          )
        }
    </div>
  )
};

export default CartModal;
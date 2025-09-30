import React from 'react';
import { correct } from '../../utils/images';
import './CartMessage.scss';

const CartMessage = () => {
  return (
    <div className='cart-message'>
      <div className='cart-message-icon'>
        <img src = {correct} alt=''/>
      </div>
      <h6 className='cart-message-text'>Товар додано до вашого кошика</h6>
    </div>
  )
};

export default CartMessage;
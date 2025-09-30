import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getCartMessageStatus, setCartMessageOff } from '../../store/cartSlice';
import Product from '../Product/Product';
import CartMessage from '../CartMessage/CartMessage';
import './ProductList.scss';

const ProductList = ({products}) => {
  const dispatch = useDispatch();
  const cartMessageStatus = useSelector(getCartMessageStatus);

  useEffect(() => {
    if(cartMessageStatus) {
      const timer = setTimeout(() => {
        dispatch(setCartMessageOff());
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [cartMessageStatus, dispatch]);

  const availableProducts = products.filter(product => product.stock > 0);


  return (
    <div className='product-lists'>
      {availableProducts.map(product => {
        let discountedPrice = product.price;
        return (
          <Product key = {product.id} product = {{...product, discountedPrice}} />
        )
      })}
      
      {cartMessageStatus && <CartMessage />}
    </div>
  )
};

export default ProductList;
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getAllCarts, removeFromCart, toggleCartQty, clearCart, getCartTotal } from '../../store/cartSlice';
import { formatPrice } from '../../utils/helpers';
import { shopping_cart } from '../../utils/images';
import './CartPage.scss';

const CartPage = () => {
  const dispatch = useDispatch();
  const carts = useSelector(getAllCarts);
  const {itemsCount, totalAmount} = useSelector((state) => state.cart);
  const navigate = useNavigate();

  console.log(carts);

  if(carts.length === 0) {
    return (
      <div className='container'>
        <div className='empty-cart'>
          <img src = {shopping_cart} alt=''/>
          <h4>Ваш кошик порожній</h4>
          <Link to="/" className='btn-shopping'>
            Відправляйтеся за покупками зараз
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
    <div className='cart'>
      <div className='container'>
        <div className='cart-content'>
          <div>
            <div className='cart-header'>
            <button type='button' className='btn-back' onClick={() => navigate(-1)}>
              <i class="fa-solid fa-chevron-left"></i>
            </button>
            <h3>Кошик</h3>
            </div>

            <div className='cart-list'>
              {carts.map((cart, idx) =>  {
                return (
                  <div className='cart-item' key={cart?.id}>
                    <div className='cart-img'>
                       <Link to={`/product/${cart?.id}`}>
                        <img className='img-cover' src = {cart?.images[0]} alt = {cart.title} />
                       </Link>
                    </div>

                    <div className='cart-info'>
                      <div className='cart-info-header'>
                        <h4>{cart?.title}</h4>
                      </div>

                      <div className='cart-row'>
                        <div className='qty'>
                          <button type='button' 
                            className='btn-qty' 
                            onClick={() => dispatch(toggleCartQty({id: cart?.id, type: "DEC"}))}
                          >
                            <i className='fas fa-minus'></i>
                          </button>

                          <div className='qty-value'>
                            {cart?.quantity}
                          </div>

                          <button type='button'
                            className='btn-qty'
                            onClick={() => dispatch(toggleCartQty({id: cart?.id, type: "INC"}))}
                          >
                            <i className='fas fa-plus'></i>
                          </button>
                        </div>

                        <span className='cart-price'>{formatPrice(cart?.price)}</span>
                      </div>
                    </div>
                  <button type='button' className='btn-delete' onClick={() => dispatch(removeFromCart(cart?.id))}>
                          <i className="fa-solid fa-xmark"></i>
                        </button>
                  </div>
                )
              })}

              <div className='clear-container'>
                <button type='button'
                  className='btn-clean'
                  onClick={() => dispatch(clearCart())}
                >
                  <i className='fas fa-trash'></i>
                  <span>Очистити кошик</span>
                </button>
              </div>
            </div>
          </div>
          

          <div className='cart-summary'>
            <h3 className='cart-summary-header'>Разом</h3>
            <div className='cart-row'>
              <span>Товарів</span>
              <span>{formatPrice(totalAmount)}</span>
            </div>
            <div className='cart-row'>
              <span>Вартість доставки</span>
              <span>Безкоштовно</span>
            </div>
            <div className='line-x'></div>
            <div className='cart-row'>
              <h5>До сплати</h5>
              <h5>{formatPrice(totalAmount)}</h5>
            </div>

            <button type='button' className='btn-order'>
              Оформити замовлення
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  )
};

export default CartPage;
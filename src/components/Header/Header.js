import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSidebarOn } from '../../store/sidebarSlice';
import { getAllCarts, getCartItemsCount, getCartTotal } from '../../store/cartSlice';
import Navbar from '../Navbar/Navbar';
import CartModal from '../CartModal/CartModal';
import './Header.scss';

const Header = () => {
  const dispatch = useDispatch();
  const carts = useSelector(getAllCarts);
  const itemsCount = useSelector(getCartItemsCount);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchTerm = (e) => {
    e.preventDefault();
    setSearchTerm(e.target.value);
  }

  const clearSearch = () => {
    setSearchTerm('');
  }
  
  useEffect(() => {
    dispatch(getCartTotal());
  }, [carts])

  return (
    <header className='header'>
      <div className='container'>
        <div className='header-container'>
          <button type='button' className='btn-sidebar'
            onClick = {() => dispatch(setSidebarOn())}
          >
            <i className='fas fa-bars'></i>
          </button>

          <Link to = "/" className='logo-container'>
            <span className='logo-box'>Art</span>Меблі
          </Link>

            <div className='search-container'>
              <Link to = {`search/${searchTerm}`} className='search-icon'>
                <i className='fa-solid fa-magnifying-glass'></i>
              </Link>

              <input type='text' 
                className='search-input' placeholder='Шукайте тут свої улюблені товари'
                value={searchTerm} onChange={(e) => handleSearchTerm(e)}
              />

              {searchTerm && (
                <button type="button" className="clear-btn" onClick={clearSearch}>
                  <i className="fa-solid fa-xmark"></i>
                </button>
              )}
              
            </div>

          <div className='icon-container'>
            <Link to = "/cart" className='btn-cart'>
              <i className='fa-solid fa-cart-shopping'></i>
              <div className='cart-items-value'>{itemsCount}</div>
              <CartModal carts = {carts}/>
            </Link>

            <Link to = "/login" className='btn-cart'>
              <i className="fa-solid fa-user"></i>
            </Link>
          </div>
        </div>
            
        <Navbar/>

      </div>
    </header>
  )
};

export default Header;
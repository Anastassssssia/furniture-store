import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector} from 'react-redux';
import { getAllCategories } from '../../store/categorySlice';
import './Navbar.scss';

const Navbar = () => {
  const categories = useSelector(getAllCategories);

  return (
    <nav className='navbar'>
      <ul className='navbar-items'>
        {
          categories.slice(0, 8).map((category, idx) => (
            <li className='navbar-item' key={idx}>
              <Link to = {`category/${category}`}>{category}</Link>
            </li>
          ))
        }
      </ul>
    </nav>
  )
};

export default Navbar;
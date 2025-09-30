import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getSidebarStatus, setSidebarOff } from '../../store/sidebarSlice';
import { fetchAsyncCategories, getAllCategories } from '../../store/categorySlice';
import './Sidebar.scss';

const Sidebar = () => {
  const dispatch = useDispatch();
  const isSidebarOn = useSelector(getSidebarStatus);
  const categories = useSelector(getAllCategories);

  useEffect (() => {
    dispatch(fetchAsyncCategories())
  }, [dispatch])
  
  return (
    <aside className={`sidebar ${isSidebarOn ? 'hide-sidebar' : ''}`}>
      <button type='button' className='btn-hide-sidebar'
        onClick={() => dispatch(setSidebarOff())}
      >
        <i className='fas fa-times'></i>
      </button>

      <div className='sidebar-cnt'>
        <div className='cat-title'>
          Усі категорії
        </div>
        <ul className='cat-list'>
          {
            categories.map((category, idx) => {
              return(
                <li key={idx} onClick={() => dispatch(setSidebarOff())}>
                  <Link to = {`category/${category}`} className='cat-list-links'>
                    {category}
                  </Link>
                </li>
              )
            })
          }
          
        </ul>
      </div>
    </aside>
  )
};

export default Sidebar;
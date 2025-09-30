import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  getAllProductsByCategory, fetchAsyncProductsOfCategory, 
  getCategoryProductsStatus 
} from '../../store/categorySlice';
import { STATUS } from '../../utils/status';
import ProductList from '../../components/ProductList/ProductList';
import Loader from '../../components/Loader/Loader';
import './CategoryProductPage.scss';

const CategoryProductPage = () => {
  const dispatch = useDispatch();
  const {category} = useParams();
  const categoryProducts = useSelector(getAllProductsByCategory);
  const categoryProductsStatus = useSelector(getCategoryProductsStatus);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchAsyncProductsOfCategory(category));
  }, [dispatch, category]);

  return (
    <div className='cat-products'>
      <div className='container'>
        <div className='cat-products-content'>
          <div className='cat-products-header'>
            <button type='button' className='btn-back' onClick={() => navigate(-1)}>
              <i class="fa-solid fa-chevron-left"></i>
            </button>
            <h3>{category.replace("-", " ")}</h3>
          </div>

          {
            categoryProductsStatus === STATUS.LOADING ? <Loader /> : <ProductList products={categoryProducts} />
          }
        </div>
      </div>
    </div>
  )
};

export default CategoryProductPage;
import React, { useEffect } from 'react';
import { useParams, useNavigate  } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  fetchAsyncSearchProduct, getSearchProducts, 
  setSearchTerm, getSearchProductsStatus, clearSearch
} from '../../store/searchSlice';
import { STATUS } from '../../utils/status';
import Loader from '../../components/Loader/Loader';
import ProductList from '../../components/ProductList/ProductList';
import './SearchPage.scss';

const SearchPage = () => {
  const dispatch = useDispatch();
  const {searchTerm} = useParams();
  const searchProducts = useSelector(getSearchProducts);
  const searchProductsStatus = useSelector(getSearchProductsStatus);
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(clearSearch());
    dispatch(fetchAsyncSearchProduct(searchTerm));
  }, [searchTerm]);

  if(searchProducts.length === 0) {
    return (
      <div className='container' style={{minHeight: "70vh"}}>
        <div className='search-empty'>
          <h1>Не знайдено жодних товарів.</h1>
        </div>
      </div>
    )
  }

  return (
    <main>
      <div className='search-content'>
        <div className='container'>
          <div className='search-box'>
            <div className='search-header'>
              <button type='button' className='btn-back' onClick={() => navigate(-1)}>
                <i class="fa-solid fa-chevron-left"></i>
              </button>

              <div className='search-header-text'>
                <h3>Пошук</h3>
                <p>Показано результати для «{searchTerm}»</p>
              </div>
            </div>

              {
                searchProductsStatus === STATUS.LOADING ? <Loader /> : <ProductList  products = {searchProducts} />
              }
          </div>
        </div>
      </div>
    </main>
  )
};

export default SearchPage;
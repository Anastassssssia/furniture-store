import React, { useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getAllCategories } from '../../store/categorySlice';
import { fetchAsyncProducts, getAllProducts, getAllProductsStatus } from '../../store/productSlice';
import { STATUS } from '../../utils/status';
import HeaderSlider from '../../components/Slider/HeaderSlider';
import Loader from '../../components/Loader/Loader';
import ProductList from '../../components/ProductList/ProductList';
import './HomePage.scss';

const randomProducts = (products) => {
  const temp = [];
  const productsCopy = [...products];

  while(productsCopy.length > 0) {
    const index = Math.floor(Math.random() * productsCopy.length);
    temp.push(productsCopy.splice(index, 1)[0]);
  }
  return temp;
};

const HomePage = () => {
  const dispatch = useDispatch();
  const categories = useSelector(getAllCategories);
  const products = useSelector(getAllProducts);
  const productStatus = useSelector(getAllProductsStatus);

  useEffect(() => {
    dispatch(fetchAsyncProducts(50));
  }, [dispatch]);
 
  const randomFourProducts = useMemo(() => {
    if(products.length > 0) {
      return randomProducts(products).slice(0, 4);
    }
    return [];
  }, [products]);

  let catProductsOne = products.filter(product => product.category === categories[0]).slice(0, 4);
  let catProductsTwo = products.filter(product => product.category === categories[1]).slice(0, 4);
  let catProductsThree = products.filter(product => product.category === categories[2]).slice(0, 4);
  let catProductsFour = products.filter(product => product.category === categories[3]).slice(0, 4);

  console.log("categories", categories);

  return (
    <main>
      <div className='slider-wrapper'>
        <HeaderSlider />
      </div>
      <div className='main-content'>
        <div className='container'>
          <div className='categories'>
            <div className='categories-item'>
              <div className='categories-item-title'>
                <h3>Перегляньте наші товари</h3>
              </div>
              {productStatus === STATUS.LOADING ? <Loader /> 
              : <ProductList products = {randomFourProducts} />}
            </div>

            <div className='categories-item'>
              <div className='categories-item-title'>
                <h3>{categories[0]}</h3>
              </div>
              {productStatus === STATUS.LOADING ? <Loader />
              : <ProductList products={catProductsOne} />}
            </div>

            <div className='categories-item'>
              <div className='categories-item-title'>
                <h3>{categories[1]}</h3>
              </div>
              {productStatus === STATUS.LOADING ? <Loader />
              : <ProductList products={catProductsTwo} />}
            </div>

            <div className='categories-item'>
              <div className='categories-item-title'>
                <h3>{categories[2]}</h3>
              </div>
              {productStatus === STATUS.LOADING ? <Loader />
              : <ProductList products={catProductsThree} />}
            </div>

            <div className='categories-item'>
              <div className='categories-item-title'>
                <h3>{categories[3]}</h3>
              </div>
              {productStatus === STATUS.LOADING ? <Loader />
              : <ProductList products={catProductsFour} />}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
};

export default HomePage;
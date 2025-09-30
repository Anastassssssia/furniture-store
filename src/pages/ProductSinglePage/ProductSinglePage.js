import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchAsyncProductSingle, getProductSingle, getSingleProductStatus} from '../../store/productSlice';
import { fetchAsyncReviews, getAllReviews } from '../../store/reviewSlice';
import {getCartMessageStatus, setCartMessageOff} from '../../store/cartSlice';
import { STATUS } from '../../utils/status';
import Loader from '../../components/Loader/Loader';
import ProductGallery from '../../components/ProductGallery/ProductGallery';
import ProductDetails from '../../components/ProductDetails/ProductDetails';
import ProductTabs from '../../components/ProductDetails/ProductTabs';
import CartMessage from '../../components/CartMessage/CartMessage';
import './ProductSinglePage.scss';

const ProductSinglePage = () => {
  const {id} = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const product = useSelector(getProductSingle);
  const reviews = useSelector(getAllReviews);
  const productSingleStatus = useSelector(getSingleProductStatus);
  const cartMessageStatus = useSelector(getCartMessageStatus);

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  const productReviews = reviews.filter(r => r.productId === parseInt(id));

  useEffect(() => {
    if(cartMessageStatus) {
      const timer = setTimeout(() => {
        dispatch(setCartMessageOff());
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [cartMessageStatus, dispatch]);

  useEffect(() => {
    dispatch(fetchAsyncProductSingle(id));
    dispatch(fetchAsyncReviews());
  }, [dispatch, id]);

  useEffect(() => {
    if (product?.images?.length > 0) {
      setActiveImage(product.images[0]);
      setActiveIndex(0);
    }
  }, [product]);

  if(productSingleStatus === STATUS.LOADING) return <Loader />

  return (
    <main>
      <div className='product-single'>
        <div className='container'>
          <div className='product-single-content'>
            <div className='product-single-l'>
              <button type='button' className='btn-back' onClick={() => navigate(-1)}>
                <i class="fa-solid fa-chevron-left"></i>
              </button>
              <ProductGallery 
                product={product}
                activeImage={activeImage}
                setActiveImage={setActiveImage}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
                isFullscreen={isFullscreen}
                setIsFullscreen={setIsFullscreen}
              />
            </div>

            <div className='product-single-r'>
              <ProductDetails
                product={product}
                quantity={quantity}
                setQuantity={setQuantity}
              />
            </div>
          </div>

          <ProductTabs product={product} reviews={productReviews} />
        </div>
      </div>

      {cartMessageStatus && <CartMessage />}
    </main>
  )
};

export default ProductSinglePage;

import React from 'react';
import {sliderImgs} from '../../utils/images';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './HeaderSlider.scss';

const HeaderSlider = () => {
  let settings = {
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1  
  };

  return (
    <div className='slider'>
        <div className='container'>
          <h1 className='slider-title'>Дізнайтеся, <br/>що потрібно вашому дому</h1>

          <div className='slider-content'>
            <Slider {...settings}>
              <div className='slider-item'>
                <img src = {sliderImgs[0]} alt = "" />
              </div>
              <div className='slider-item'>
                  <img src = {sliderImgs[1]} alt = "" />
              </div>
              <div className='slider-item'>
                  <img src = {sliderImgs[2]} alt = "" />
              </div>
            </Slider>
          </div>
        </div>
    </div>
  )
};

export default HeaderSlider;
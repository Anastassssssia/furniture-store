import React from 'react';
import {loader} from '../../utils/images';
import './Loader.scss';

const Loader = () => {
  return (
    <div className='container'>
      <div className='loader'>
        <img src = {loader} alt='' />
      </div>
    </div>
  )
};

export default Loader;
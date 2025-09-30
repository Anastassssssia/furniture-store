import React,  { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.scss';

const Footer = () => {
  const [checked, setChecked] = useState(false);

  return (
    <footer className='footer'>
      <div className='container'>
        <div className='footer-content'>
          <div className='social'>
            <button type='button' className='btn-social'>
              <i className="fa-brands fa-instagram"></i>
            </button>
            <button type='button' className='btn-social'>
              <i className="fa-brands fa-pinterest"></i>
            </button>
            <button type='button' className='btn-social'>
              <i className="fa-brands fa-youtube"></i>
            </button>
          </div>

          <div>
            <span>&copy; <b>Art</b>Меблі 2025</span>
          </div>

          <div className='theme-toggle'>
            <i className="fa-solid fa-moon"></i>
            <label className="switch">
              <input type="checkbox" checked={checked} onChange={() => setChecked(!checked)}/>
              <span className="slider"></span>
            </label>
            <i className="fa-solid fa-sun"></i>
          </div>
          
        </div>
      </div>
    </footer>
  )
};

export default Footer;
import React, { useEffect, useState } from 'react';
import './ProductGallery.scss';

const ProductGallery = ({
    product, activeImage, setActiveImage, activeIndex, 
    setActiveIndex, isFullscreen, setIsFullscreen
}) => {
    const [thumbIndex, setThumbIndex] = useState(0);
    const [thumbsPerView, setThumbsPerView] = useState(4);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1050) setThumbsPerView(4);
            else if (window.innerWidth >= 900) setThumbsPerView(3);
            else if (window.innerWidth >= 768) setThumbsPerView(2);
            else if (window.innerWidth <= 400) setThumbsPerView(3);
            else  setThumbsPerView(4);
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const nextThumbs = () => {
        if (thumbIndex + thumbsPerView  < product?.images?.length) {
            setThumbIndex(thumbIndex + 1);
        }
    };

    const prevThumbs = () => {
        if (thumbIndex > 0) {
            setThumbIndex(thumbIndex - 1);
        }
    };

    const showPrevImage = (e) => {
        e.stopPropagation();
        if (activeIndex > 0) {
            setActiveIndex(activeIndex - 1);
            setActiveImage(product.images[activeIndex - 1]);
        }
    };

    const showNextImage = (e) => {
        e.stopPropagation();
        if (activeIndex < product.images.length - 1) {
            setActiveIndex(activeIndex + 1);
            setActiveImage(product.images[activeIndex + 1]);
        }
    };

  return (
    <div className='product-img'>
        <div className='product-img-zoom' onClick={() => setIsFullscreen(true)}>
            <img src={activeImage} alt='' className='img-cover' />
        </div>

        <div className='product-img-thumbs'>
            {product?.images?.length > 4 && (
            <button className="thumb-nav left" onClick={prevThumbs} disabled={thumbIndex === 0}>
                <i class="fa-solid fa-chevron-left"></i>
            </button>
            )}
            
            
            {product?.images?.slice(thumbIndex, thumbIndex + thumbsPerView).map((img, idx) => (
            <div className='thumb-item' key={idx} onClick={() => 
                {
                setActiveImage(img); 
                setActiveIndex(thumbIndex + idx);
                }}
            >
                <img src={img} alt='' />
            </div>
            ))}

            {product?.images?.length > 4 && (
            <button className="thumb-nav right" onClick={nextThumbs} disabled={thumbIndex + 4 >= product?.images?.length}>
                <i class="fa-solid fa-chevron-right"></i>
            </button>
            )}
        </div>

        {isFullscreen && (
            <div className="fullscreen" 
                onClick={() => setIsFullscreen(false)}
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") showPrevImage(e);
                    if (e.key === "ArrowRight") showNextImage(e);
                }}
            >
            {product?.images?.length > 1 && (<>
                <button className="fullscreen-nav left" onClick={showPrevImage} disabled={activeIndex === 0}>
                <i class="fa-solid fa-chevron-left"></i>
                </button>

                <button className="fullscreen-nav right" onClick={showNextImage} disabled={activeIndex === product.images.length - 1}>
                <i class="fa-solid fa-chevron-right"></i>
                </button>
            </>)}

            <img src={activeImage} alt='' className="fullscreen-img" />
                
            </div>
        )}
    </div>
  )
};

export default ProductGallery;
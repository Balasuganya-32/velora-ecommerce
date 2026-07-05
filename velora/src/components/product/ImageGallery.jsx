import React, { useState, useEffect } from 'react';

const ImageGallery = ({ images = [] }) => {
  const [activeImage, setActiveImage] = useState('');
  const [fade, setFade] = useState(false);

  // Set initial active image when images load
  useEffect(() => {
    if (images.length > 0) {
      setActiveImage(images[0]);
    }
  }, [images]);

  const handleThumbnailClick = (imgUrl) => {
    if (imgUrl === activeImage) return;
    setFade(true);
    // Smooth transition between image swaps
    setTimeout(() => {
      setActiveImage(imgUrl);
      setFade(false);
    }, 150);
  };

  if (images.length === 0) {
    return (
      <div className="bg-light rounded-3 d-flex align-items-center justify-content-center" style={{ height: '400px' }}>
        <span className="text-muted">No images available</span>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column gap-3">
      {/* Main Image View */}
      <div 
        className="bg-white border rounded-3 overflow-hidden d-flex align-items-center justify-content-center position-relative shadow-sm"
        style={{ height: '450px', transition: 'all 0.3s ease' }}
      >
        <img 
          src={activeImage} 
          alt="Product Showcase" 
          className="w-100 h-100 object-fit-cover"
          style={{ 
            transition: 'opacity 0.15s ease-in-out',
            opacity: fade ? 0.3 : 1 
          }}
        />
      </div>

      {/* Thumbnails Row */}
      <div className="row g-2">
        {images.map((imgUrl, idx) => (
          <div key={idx} className="col-3">
            <button
              onClick={() => handleThumbnailClick(imgUrl)}
              className="btn p-0 w-100 border rounded-3 overflow-hidden"
              style={{ 
                height: '80px',
                borderColor: activeImage === imgUrl ? 'var(--velora-primary) !important' : 'var(--velora-border)',
                borderWidth: activeImage === imgUrl ? '2px' : '1px',
                boxShadow: activeImage === imgUrl ? '0 4px 12px rgba(26, 86, 219, 0.15)' : 'none',
                opacity: activeImage === imgUrl ? 1 : 0.7,
                transition: 'var(--velora-transition)'
              }}
              aria-label={`View Product Image ${idx + 1}`}
            >
              <img 
                src={imgUrl} 
                alt={`Thumbnail ${idx + 1}`} 
                className="w-100 h-100 object-fit-cover"
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGallery;

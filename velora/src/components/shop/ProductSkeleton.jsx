import React from 'react';

const ProductSkeleton = () => {
  return (
    <div className="velora-card border-light bg-white d-flex flex-column h-100" style={{ pointerEvents: 'none' }}>
      {/* Skeleton Image Area */}
      <div className="skeleton w-100" style={{ height: '280px', borderTopLeftRadius: 'var(--velora-radius-lg)', borderTopRightRadius: 'var(--velora-radius-lg)' }}></div>
      
      {/* Skeleton Content */}
      <div className="p-4 d-flex flex-column flex-grow-1">
        {/* Category */}
        <div className="skeleton mb-2" style={{ height: '12px', width: '30%' }}></div>
        
        {/* Title */}
        <div className="skeleton mb-1 w-100" style={{ height: '18px' }}></div>
        <div className="skeleton mb-3" style={{ height: '18px', width: '80%' }}></div>
        
        {/* Rating Stars */}
        <div className="skeleton mb-4" style={{ height: '14px', width: '50%' }}></div>
        
        {/* Bottom Row (Price + Button) */}
        <div className="mt-auto d-flex align-items-center justify-content-between">
          <div className="skeleton" style={{ height: '24px', width: '35%' }}></div>
          <div className="skeleton" style={{ height: '36px', width: '25%', borderRadius: 'var(--velora-radius-md)' }}></div>
        </div>
      </div>
    </div>
  );
};

export default ProductSkeleton;

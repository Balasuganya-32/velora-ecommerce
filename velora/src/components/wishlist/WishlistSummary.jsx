import React from 'react';
import { FiCheckCircle, FiXCircle, FiHeart } from 'react-icons/fi';

/**
 * WishlistSummary displays metrics about the items currently inside the wishlist.
 *
 * @param {object} props
 * @param {Array} props.items - List of products in the wishlist.
 */
const WishlistSummary = ({ items = [] }) => {
  const totalCount = items.length;
  
  // Calculate stock status
  const outOfStockCount = items.filter(
    (item) => item.stockStatus?.toLowerCase() === 'out of stock'
  ).length;
  const availableCount = totalCount - outOfStockCount;

  return (
    <div className="card border-0 rounded-3 shadow-sm bg-white p-4 mb-4">
      <div className="row g-4 align-items-center">
        
        {/* Total Items Info */}
        <div className="col-12 col-md-4 border-end-md">
          <div className="d-flex align-items-center gap-3">
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center bg-primary-subtle text-primary" 
              style={{ width: '48px', height: '48px', backgroundColor: 'rgba(26, 86, 219, 0.1)' }}
            >
              <FiHeart size={20} className="fill-current text-primary" />
            </div>
            <div>
              <span className="text-secondary small fw-medium d-block">Total Wishlist Items</span>
              <strong className="fs-4 text-dark">{totalCount}</strong>
            </div>
          </div>
        </div>

        {/* Available Items Info */}
        <div className="col-6 col-md-4 border-end-md">
          <div className="d-flex align-items-center gap-3">
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center bg-success-subtle text-success" 
              style={{ width: '48px', height: '48px', backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
            >
              <FiCheckCircle size={20} />
            </div>
            <div>
              <span className="text-secondary small fw-medium d-block">Available In Stock</span>
              <strong className="fs-4 text-success">{availableCount}</strong>
            </div>
          </div>
        </div>

        {/* Out of Stock Items Info */}
        <div className="col-6 col-md-4">
          <div className="d-flex align-items-center gap-3">
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center bg-danger-subtle text-danger" 
              style={{ width: '48px', height: '48px', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
            >
              <FiXCircle size={20} />
            </div>
            <div>
              <span className="text-secondary small fw-medium d-block">Out of Stock</span>
              <strong className="fs-4 text-danger">{outOfStockCount}</strong>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WishlistSummary;

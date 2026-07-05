import React from 'react';
import { FiShoppingBag, FiTrash2, FiEye } from 'react-icons/fi';

/**
 * WishlistItemCard displays a single product item inside the wishlist grid.
 *
 * @param {object} props
 * @param {object} props.product - The product object to display.
 * @param {function} props.onAddToCart - Action to add/move product to cart.
 * @param {function} props.onRemove - Action to remove product from wishlist.
 * @param {function} props.onView - Action to view product details.
 */
const WishlistItemCard = ({ product, onAddToCart, onRemove, onView }) => {
  // Calculate discount percentage if not present in dummy data
  const discountPercent = product.discountPercentage || 
    (product.originalPrice > product.price 
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
      : 0);

  // Determine stock styling
  const isOutOfStock = product.stockStatus?.toLowerCase() === 'out of stock';
  const isLowStock = product.stockStatus?.toLowerCase() === 'low stock';

  return (
    <div className="card h-100 border-0 rounded-3 shadow-sm hover-lift bg-white overflow-hidden transition-all">
      {/* Product Image & Badges */}
      <div className="position-relative overflow-hidden bg-light" style={{ height: '260px' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-100 h-100 object-fit-cover transition-transform duration-500 hover-scale"
          style={{ transition: 'transform 0.5s ease' }}
        />
        
        {/* Discount Badge */}
        {discountPercent > 0 && (
          <span 
            className="position-absolute top-3 start-3 badge rounded-pill px-3 py-2 text-white fw-bold shadow-sm"
            style={{ backgroundColor: '#EF4444', zIndex: 2, fontSize: '0.75rem' }}
          >
            {discountPercent}% OFF
          </span>
        )}

        {/* Stock Status Badge */}
        <span 
          className="position-absolute top-3 end-3 badge rounded-pill px-3 py-2 fw-semibold shadow-sm"
          style={{ 
            backgroundColor: isOutOfStock 
              ? '#FEE2E2' 
              : isLowStock 
                ? '#FEF3C7' 
                : '#D1FAE5',
            color: isOutOfStock 
              ? '#EF4444' 
              : isLowStock 
                ? '#D97706' 
                : '#10B981',
            zIndex: 2,
            fontSize: '0.75rem'
          }}
        >
          {product.stockStatus || 'In Stock'}
        </span>
      </div>

      {/* Product Details */}
      <div className="card-body d-flex flex-column p-4">
        {/* Category & Brand */}
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="text-uppercase fw-bold text-muted" style={{ fontSize: '0.7rem', letterSpacing: '0.05em' }}>
            {product.category}
          </span>
          <span className="text-secondary small fw-medium">
            {product.brand || 'Velora Design'}
          </span>
        </div>

        {/* Product Name */}
        <h3 
          className="card-title h6 fw-bold mb-3 text-dark text-truncate-2" 
          style={{ 
            minHeight: '44px', 
            lineHeight: '1.4',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Pricing */}
        <div className="mb-4 mt-auto">
          {product.originalPrice > product.price ? (
            <div className="d-flex align-items-baseline gap-2">
              <span className="fs-5 fw-extrabold text-primary" style={{ color: 'var(--velora-primary)' }}>
                ${product.price.toFixed(2)}
              </span>
              <span className="text-muted text-decoration-line-through small">
                ${product.originalPrice.toFixed(2)}
              </span>
            </div>
          ) : (
            <span className="fs-5 fw-extrabold text-primary" style={{ color: 'var(--velora-primary)' }}>
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="d-flex flex-column gap-2">
          {/* Main Action: Add to Cart (Royal Blue Theme) */}
          <button 
            onClick={() => onAddToCart(product)}
            className="btn btn-primary w-100 py-2.5 d-flex align-items-center justify-content-center gap-2"
            style={{ 
              borderRadius: 'var(--velora-radius-md)', 
              fontSize: '0.9rem',
              backgroundColor: 'var(--velora-primary)',
              borderColor: 'var(--velora-primary)'
            }}
            disabled={isOutOfStock}
          >
            <FiShoppingBag size={16} /> Add to Cart
          </button>

          {/* Secondary Actions Row */}
          <div className="d-flex gap-2">
            {/* View Product Details */}
            <button 
              onClick={() => onView(product.id)}
              className="btn btn-outline-secondary flex-grow-1 py-2 d-flex align-items-center justify-content-center gap-2 border-gray-300 text-secondary"
              style={{ borderRadius: 'var(--velora-radius-md)', fontSize: '0.85rem' }}
            >
              <FiEye size={15} /> View Details
            </button>

            {/* Remove from Wishlist */}
            <button 
              onClick={() => onRemove(product.id, product.name)}
              className="btn btn-outline-danger py-2 px-3 d-flex align-items-center justify-content-center"
              style={{ borderRadius: 'var(--velora-radius-md)' }}
              title="Remove from Wishlist"
              aria-label="Remove from Wishlist"
            >
              <FiTrash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistItemCard;

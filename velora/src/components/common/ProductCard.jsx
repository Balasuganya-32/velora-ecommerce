import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHeart, FiEye, FiShoppingBag, FiStar } from 'react-icons/fi';
import { useApp } from '../../hooks/useApp';

const ProductCard = ({ product, onAddToCart, onAddToWishlist, onQuickView }) => {
  const navigate = useNavigate();
  const { addToCart, addToWishlist } = useApp();

  // Default event handlers if not provided
  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(product);
    } else {
      addToCart(product, 1);
      alert(`"${product.name}" added to cart!`);
    }
  };

  const handleAddToWishlist = (e) => {
    e.stopPropagation();
    if (onAddToWishlist) {
      onAddToWishlist(product);
    } else {
      addToWishlist(product);
      alert(`"${product.name}" added to wishlist!`);
    }
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    } else {
      alert(`Quick View: ${product.description}`);
    }
  };

  // Helper to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    const floorRating = Math.floor(rating);
    for (let i = 1; i <= 5; i++) {
      if (i <= floorRating) {
        stars.push(
          <FiStar 
            key={i} 
            className="rating-stars fill-current" 
            style={{ fill: 'var(--velora-yellow)', color: 'var(--velora-yellow)' }} 
          />
        );
      } else {
        stars.push(<FiStar key={i} className="text-muted opacity-40" />);
      }
    }
    return stars;
  };

  return (
    <div 
      className="velora-card position-relative d-flex flex-column h-100" 
      onClick={() => navigate(`/product/${product.id}`)}
      style={{ cursor: 'pointer' }}
    >
      {/* Badge Overlay */}
      {product.badge && (
        <div className="badge-overlay">
          <span className={`badge badge-velora ${
            product.badge.toLowerCase().includes('sale') || product.badge.includes('%') 
              ? 'badge-velora-sale' 
              : product.badge.toLowerCase().includes('new') 
                ? 'badge-velora-new' 
                : 'badge-velora-primary'
          }`}>
            {product.badge}
          </span>
        </div>
      )}

      {/* Actions Hover Overlay */}
      <div className="action-overlay">
        <button 
          onClick={handleAddToWishlist}
          className="btn btn-light shadow-sm btn-icon-velora"
          title="Add to Wishlist"
          aria-label="Add to Wishlist"
        >
          <FiHeart size={18} />
        </button>
        <button 
          onClick={handleQuickView}
          className="btn btn-light shadow-sm btn-icon-velora"
          title="Quick View"
          aria-label="Quick View"
        >
          <FiEye size={18} />
        </button>
      </div>

      {/* Product Image */}
      <div className="img-hover-scale" style={{ height: '280px', backgroundColor: '#f3f4f6' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-100 h-100 object-fit-cover"
          loading="lazy"
        />
      </div>

      {/* Card Content */}
      <div className="p-4 d-flex flex-column flex-grow-1">
        {/* Category */}
        <span className="text-muted text-uppercase fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>
          {product.category}
        </span>

        {/* Product Title */}
        <h3 className="fs-6 fw-bold my-2 text-dark" style={{ minHeight: '44px', lineBreak: 'anywhere', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }} title={product.name}>
          {product.name}
        </h3>

        {/* Rating */}
        <div className="d-flex align-items-center gap-1 mb-3">
          <div className="d-flex gap-1">
            {renderStars(product.rating)}
          </div>
          <span className="text-muted small ms-2" style={{ fontSize: '0.8rem' }}>({product.reviewCount})</span>
        </div>

        {/* Pricing and CTA Button Row */}
        <div className="mt-auto d-flex align-items-center justify-content-between">
          <div>
            {product.isSale ? (
              <div className="d-flex align-items-center gap-2">
                <span className="fs-5 fw-bold text-danger">${product.price.toFixed(2)}</span>
                <span className="text-muted text-decoration-line-through small" style={{ fontSize: '0.8rem' }}>${product.originalPrice.toFixed(2)}</span>
              </div>
            ) : (
              <span className="fs-5 fw-bold text-dark">${product.price.toFixed(2)}</span>
            )}
          </div>

          <button 
            onClick={handleAddToCart}
            className="btn btn-velora py-2 px-3 d-flex align-items-center justify-content-center gap-2"
            style={{ borderRadius: 'var(--velora-radius-md)' }}
            title="Add to Cart"
            aria-label="Add to Cart"
          >
            <FiShoppingBag size={18} />
            <span className="d-none d-sm-inline" style={{ fontSize: '0.9rem' }}>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiHeart, FiShoppingBag, FiStar, FiMinus, FiPlus } from 'react-icons/fi';
import { useApp } from '../../hooks/useApp';

const ProductInfo = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, addToWishlist } = useApp();
  const navigate = useNavigate();

  const handleIncrement = () => {
    if (quantity < 10) setQuantity(quantity + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`Added ${quantity} item(s) of "${product.name}" to cart!`);
  };

  const handleAddToWishlist = () => {
    addToWishlist(product);
    alert(`"${product.name}" added to wishlist!`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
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

  // Stock status styling helper
  const getStockBadge = (stockStatus = 'In Stock') => {
    if (stockStatus.toLowerCase() === 'out of stock') {
      return <span className="badge bg-danger rounded-pill px-3 py-2">Out of Stock</span>;
    }
    if (stockStatus.toLowerCase() === 'low stock') {
      return <span className="badge bg-warning text-dark rounded-pill px-3 py-2">Low Stock</span>;
    }
    return <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill px-3 py-2">In Stock</span>;
  };

  return (
    <div className="d-flex flex-column gap-3">
      {/* Category & Stock Status */}
      <div className="d-flex align-items-center justify-content-between">
        <span className="text-primary text-uppercase fw-bold small tracking-wider" style={{ fontSize: '0.8rem' }}>
          {product.category}
        </span>
        {getStockBadge(product.stockStatus || 'In Stock')}
      </div>

      {/* Product Name */}
      <h1 className="h2 fw-bold text-dark mb-1" style={{ fontFamily: 'var(--velora-font-heading)' }}>
        {product.name}
      </h1>

      {/* Brand & Reviews */}
      <div className="d-flex align-items-center gap-3 border-bottom pb-3">
        <span className="text-muted small">Brand: <span className="fw-semibold text-dark">{product.brand || 'Velora Classic'}</span></span>
        <span className="text-muted opacity-50">|</span>
        <div className="d-flex align-items-center gap-2">
          <div className="d-flex gap-0.5">
            {renderStars(product.rating)}
          </div>
          <span className="text-dark fw-semibold small">{product.rating}</span>
          <span className="text-muted small">({product.reviewCount} Reviews)</span>
        </div>
      </div>

      {/* Pricing */}
      <div className="my-2 py-1">
        {product.isSale ? (
          <div className="d-flex align-items-center gap-3">
            <span className="fs-2 fw-bold text-danger">${product.price.toFixed(2)}</span>
            <span className="text-muted text-decoration-line-through fs-5">${product.originalPrice.toFixed(2)}</span>
            <span className="badge badge-velora badge-velora-sale px-3 py-2">
              Save {product.discountPercentage || Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
            </span>
          </div>
        ) : (
          <span className="fs-2 fw-bold text-dark">${product.price.toFixed(2)}</span>
        )}
      </div>

      {/* Short Description */}
      <p className="text-secondary mb-4" style={{ lineHeight: '1.6', fontSize: '1rem' }}>
        {product.description}
      </p>

      {/* Quantity Selector and Actions */}
      <div className="d-flex flex-column gap-3 border-top pt-4">
        {/* Quantity Select Row */}
        <div className="d-flex align-items-center gap-3">
          <span className="fw-semibold text-dark" style={{ width: '80px' }}>Quantity:</span>
          <div className="input-group" style={{ width: '130px' }}>
            <button 
              className="btn btn-outline-secondary border-gray-300 d-flex align-items-center justify-content-center"
              type="button" 
              onClick={handleDecrement}
              disabled={quantity <= 1}
              style={{ width: '38px', height: '38px', borderRadius: 'var(--velora-radius-md) 0 0 var(--velora-radius-md)' }}
            >
              <FiMinus />
            </button>
            <input 
              type="text" 
              className="form-control border-gray-300 text-center fw-bold bg-white" 
              value={quantity} 
              readOnly 
              style={{ height: '38px' }}
            />
            <button 
              className="btn btn-outline-secondary border-gray-300 d-flex align-items-center justify-content-center" 
              type="button" 
              onClick={handleIncrement}
              disabled={quantity >= 10}
              style={{ width: '38px', height: '38px', borderRadius: '0 var(--velora-radius-md) var(--velora-radius-md) 0' }}
            >
              <FiPlus />
            </button>
          </div>
        </div>

        {/* Buttons Row */}
        <div className="d-flex flex-wrap gap-2 mt-2">
          {/* Add to Cart */}
          <button 
            onClick={handleAddToCart}
            className="btn btn-velora py-3 flex-grow-1 d-flex align-items-center justify-content-center gap-2"
          >
            <FiShoppingBag size={20} /> Add to Cart
          </button>
          
          {/* Buy Now */}
          <button 
            onClick={handleBuyNow}
            className="btn btn-velora-outline py-3 flex-grow-1"
          >
            Buy It Now
          </button>

          {/* Add to Wishlist */}
          <button 
            onClick={handleAddToWishlist}
            className="btn btn-outline-secondary d-flex align-items-center justify-content-center border-gray-300"
            style={{ width: '54px', height: '54px', borderRadius: 'var(--velora-radius-md)' }}
            title="Add to Wishlist"
            aria-label="Add to Wishlist"
          >
            <FiHeart size={22} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductInfo;

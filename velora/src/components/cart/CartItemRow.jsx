import React from 'react';
import { Link } from 'react-router-dom';
import { FiMinus, FiPlus, FiTrash2, FiHeart } from 'react-icons/fi';

const CartItemRow = ({ item, onQuantityChange, onRemove, onMoveToWishlist }) => {
  const handleDecrement = () => {
    if (item.quantity > 1) {
      onQuantityChange(item.id, item.quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (item.quantity < 10) {
      onQuantityChange(item.id, item.quantity + 1);
    }
  };

  return (
    <div className="card border rounded-3 p-3 mb-3 shadow-sm bg-white position-relative hover-lift">
      <div className="row align-items-center g-3">
        
        {/* 1. Image Column */}
        <div className="col-4 col-md-2 text-center">
          <div className="overflow-hidden rounded" style={{ height: '90px', width: '90px', margin: '0 auto', backgroundColor: '#f3f4f6' }}>
            <img 
              src={item.image} 
              alt={item.name} 
              className="w-100 h-100 object-fit-cover"
            />
          </div>
        </div>

        {/* 2. Details Column */}
        <div className="col-8 col-md-4 text-start">
          <span className="text-muted text-uppercase fw-semibold" style={{ fontSize: '0.75rem', letterSpacing: '0.05em' }}>
            {item.category}
          </span>
          <h4 className="fs-6 fw-bold mb-1 mt-1 text-dark text-truncate-2">
            <Link to={`/product/${item.id}`} className="text-decoration-none text-dark hover-text-primary">
              {item.name}
            </Link>
          </h4>
          <p className="text-muted small mb-0">Brand: <span className="fw-semibold">{item.brand || 'Velora Labs'}</span></p>
        </div>

        {/* 3. Price Column */}
        <div className="col-4 col-md-2 text-md-center text-start">
          <div className="text-muted small d-md-none">Unit Price:</div>
          <span className="fw-bold text-dark">${item.price.toFixed(2)}</span>
        </div>

        {/* 4. Quantity Modifier Column */}
        <div className="col-8 col-md-2 d-flex justify-content-md-center justify-content-start">
          <div className="input-group" style={{ width: '110px' }}>
            <button 
              className="btn btn-outline-secondary border-gray-300 d-flex align-items-center justify-content-center p-0" 
              type="button"
              onClick={handleDecrement}
              disabled={item.quantity <= 1}
              style={{ width: '32px', height: '32px', borderRadius: 'var(--velora-radius-sm) 0 0 var(--velora-radius-sm)' }}
              aria-label="Decrease quantity"
            >
              <FiMinus size={14} />
            </button>
            <input 
              type="text" 
              className="form-control border-gray-300 text-center fw-bold bg-white p-0" 
              value={item.quantity} 
              readOnly 
              style={{ height: '32px', fontSize: '0.9rem' }}
            />
            <button 
              className="btn btn-outline-secondary border-gray-300 d-flex align-items-center justify-content-center p-0" 
              type="button"
              onClick={handleIncrement}
              disabled={item.quantity >= 10}
              style={{ width: '32px', height: '32px', borderRadius: '0 var(--velora-radius-sm) var(--velora-radius-sm) 0' }}
              aria-label="Increase quantity"
            >
              <FiPlus size={14} />
            </button>
          </div>
        </div>

        {/* 5. Total & Actions Column */}
        <div className="col-12 col-md-2 d-flex flex-row flex-md-column align-items-center align-items-md-end justify-content-between justify-content-md-center gap-2">
          {/* Total Price */}
          <div className="text-md-end text-start">
            <span className="text-muted small d-md-none">Total: </span>
            <span className="fs-5 fw-bold text-primary">${(item.price * item.quantity).toFixed(2)}</span>
          </div>

          {/* Action buttons */}
          <div className="d-flex gap-2">
            <button 
              onClick={() => onMoveToWishlist(item)}
              className="btn btn-light btn-sm text-muted p-2"
              title="Move to Wishlist"
              style={{ borderRadius: 'var(--velora-radius-sm)' }}
              aria-label="Move to Wishlist"
            >
              <FiHeart size={16} />
            </button>
            <button 
              onClick={() => onRemove(item.id)}
              className="btn btn-light btn-sm text-danger p-2"
              title="Remove Item"
              style={{ borderRadius: 'var(--velora-radius-sm)' }}
              aria-label="Remove Item"
            >
              <FiTrash2 size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CartItemRow;

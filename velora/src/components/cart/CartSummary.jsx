import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTag, FiTrash2 } from 'react-icons/fi';

const CartSummary = ({
  totalItems,
  subtotal,
  discount,
  shipping,
  tax,
  grandTotal,
  couponCode,
  setCouponCode,
  onApplyCoupon,
  couponMessage,
  couponSuccess,
  onClearCart,
  onProceed
}) => {
  return (
    <div className="d-flex flex-column gap-4">
      {/* 1. Summary Card */}
      <div className="card border rounded-3 p-4 shadow-sm bg-white">
        <h3 className="fs-5 fw-bold mb-4 text-dark border-bottom pb-2" style={{ fontFamily: 'var(--velora-font-heading)' }}>
          Order Summary
        </h3>

        <div className="d-flex flex-column gap-3 mb-4" style={{ fontSize: '0.95rem' }}>
          <div className="d-flex align-items-center justify-content-between text-secondary">
            <span>Total Items:</span>
            <span className="fw-semibold text-dark">{totalItems}</span>
          </div>

          <div className="d-flex align-items-center justify-content-between text-secondary">
            <span>Subtotal:</span>
            <span className="fw-semibold text-dark">${subtotal.toFixed(2)}</span>
          </div>

          {discount > 0 && (
            <div className="d-flex align-items-center justify-content-between text-success">
              <span>Coupon Discount:</span>
              <span className="fw-semibold">-${discount.toFixed(2)}</span>
            </div>
          )}

          <div className="d-flex align-items-center justify-content-between text-secondary">
            <span>Shipping & Handling:</span>
            <span className="fw-semibold text-dark">
              {shipping === 0 ? <span className="text-success fw-bold">FREE</span> : `$${shipping.toFixed(2)}`}
            </span>
          </div>

          <div className="d-flex align-items-center justify-content-between text-secondary">
            <span>Estimated Tax (8%):</span>
            <span className="fw-semibold text-dark">${tax.toFixed(2)}</span>
          </div>

          <hr className="my-2 border-light" />

          <div className="d-flex align-items-center justify-content-between text-dark fs-5 fw-bold">
            <span>Grand Total:</span>
            <span className="text-primary">${grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-flex flex-column gap-2">
          <button 
            onClick={onProceed}
            className="btn btn-velora py-3 w-100 d-flex align-items-center justify-content-center gap-2"
          >
            Proceed to Checkout <FiArrowRight />
          </button>
          
          <Link 
            to="/shop" 
            className="btn btn-outline-secondary py-3 w-100 fw-semibold"
            style={{ borderRadius: 'var(--velora-radius-md)' }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>

      {/* 2. Coupon Card */}
      <div className="card border rounded-3 p-4 shadow-sm bg-white">
        <h4 className="fs-6 fw-bold mb-3 text-dark d-flex align-items-center gap-2">
          <FiTag className="text-primary" /> Apply Promo Code
        </h4>

        <form onSubmit={onApplyCoupon} className="d-flex gap-2">
          <input
            type="text"
            className="form-control form-control-velora bg-light text-uppercase"
            placeholder="e.g. VELORA15"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
          />
          <button 
            type="submit" 
            className="btn btn-primary px-3 fw-bold"
            style={{ borderRadius: 'var(--velora-radius-md)' }}
          >
            Apply
          </button>
        </form>

        {/* Success/Error Feedback Messages */}
        {couponMessage && (
          <div className={`mt-3 small p-2 rounded ${couponSuccess ? 'bg-success-subtle text-success border border-success-subtle' : 'bg-danger-subtle text-danger border border-danger-subtle'}`} style={{ fontWeight: '500' }}>
            {couponMessage}
          </div>
        )}

        <div className="text-muted mt-3" style={{ fontSize: '0.75rem' }}>
          <p className="mb-1">💡 Tips:</p>
          <ul className="mb-0 ps-3">
            <li>Use <strong className="text-dark">VELORA15</strong> for 15% OFF products</li>
            <li>Use <strong className="text-dark">FREESHIP</strong> for free shipping charges</li>
          </ul>
        </div>
      </div>

      {/* 3. Empty Actions */}
      <div className="text-center">
        <button 
          onClick={onClearCart}
          className="btn btn-link text-danger text-decoration-none d-inline-flex align-items-center gap-2 small fw-semibold"
        >
          <FiTrash2 /> Clear Shopping Cart
        </button>
      </div>
    </div>
  );
};

export default CartSummary;

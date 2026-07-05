import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { products } from '../dummyData/dummyData';
import CartItemRow from '../components/cart/CartItemRow';
import CartSummary from '../components/cart/CartSummary';
import { FiArrowLeft, FiShoppingBag } from 'react-icons/fi';

const Cart = () => {
  const navigate = useNavigate();
  const { 
    cart: cartItems, 
    updateCartQuantity, 
    removeFromCart, 
    moveToWishlist, 
    clearCart, 
    placeOrder 
  } = useApp();

  // Coupon state variables
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupons, setAppliedCoupons] = useState({
    discount15: false,
    freeShipping: false
  });
  const [couponMessage, setCouponMessage] = useState('');
  const [couponSuccess, setCouponSuccess] = useState(false);

  // Calculate totals count dynamically
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Price Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // 15% discount coupon check
  const discount = appliedCoupons.discount15 ? subtotal * 0.15 : 0;
  
  // Standard shipping fee is $15 unless subtotal is >= $150 or Free Shipping coupon is applied
  const shipping = (subtotal - discount) >= 150 || appliedCoupons.freeShipping || subtotal === 0 ? 0 : 15;
  
  // Estimated sales tax (8%)
  const tax = (subtotal - discount) * 0.08;
  
  // Grand Total calculation
  const grandTotal = subtotal - discount + shipping + tax;

  // Quantity Change Handler
  const handleQuantityChange = (id, newQuantity) => {
    updateCartQuantity(id, newQuantity);
  };

  // Remove Item Handler
  const handleRemove = (id) => {
    const item = cartItems.find((p) => p.id === id);
    removeFromCart(id);
    alert(`"${item ? item.name : 'Item'}" removed from cart!`);
  };

  // Move Item to Wishlist Handler
  const handleMoveToWishlist = (item) => {
    moveToWishlist(item);
    alert(`"${item.name}" moved to your wishlist!`);
  };

  // Clear Cart Handler
  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to remove all items from your cart?")) {
      clearCart();
      setAppliedCoupons({ discount15: false, freeShipping: false });
      setCouponMessage('');
      alert("Shopping cart cleared!");
    }
  };

  // Coupon Submission Handler
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const cleanCode = couponCode.trim().toUpperCase();

    if (cleanCode === 'VELORA15') {
      if (appliedCoupons.discount15) {
        setCouponSuccess(false);
        setCouponMessage("Coupon 'VELORA15' is already applied!");
      } else {
        setAppliedCoupons(prev => ({ ...prev, discount15: true }));
        setCouponSuccess(true);
        setCouponMessage("Success! Promo code 'VELORA15' applied (15% OFF products).");
        setCouponCode('');
      }
    } else if (cleanCode === 'FREESHIP') {
      if (appliedCoupons.freeShipping) {
        setCouponSuccess(false);
        setCouponMessage("Coupon 'FREESHIP' is already applied!");
      } else {
        setAppliedCoupons(prev => ({ ...prev, freeShipping: true }));
        setCouponSuccess(true);
        setCouponMessage("Success! Free shipping has been applied to this order.");
        setCouponCode('');
      }
    } else if (cleanCode === '') {
      setCouponSuccess(false);
      setCouponMessage("Please enter a valid coupon code.");
    } else {
      setCouponSuccess(false);
      setCouponMessage("Invalid promo code. Please try 'VELORA15' or 'FREESHIP'.");
    }

    // Dismiss message after 5 seconds
    setTimeout(() => setCouponMessage(''), 5000);
  };

  // Checkout Redirect Mockup
  const handleProceed = () => {
    const order = placeOrder(cartItems, {
      subtotal,
      discount,
      shipping,
      tax,
      grandTotal
    });
    alert(`Thank you! Order ${order.id} has been placed successfully. Grand Total: $${grandTotal.toFixed(2)}.`);
    navigate('/profile');
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      {/* Breadcrumb Navigation Bar */}
      <div className="bg-white border-bottom py-3 mb-4">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 small">
              <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/shop" className="text-decoration-none">Shop</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Shopping Cart</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container">
        <h1 className="h2 fw-bold mb-4 text-dark" style={{ fontFamily: 'var(--velora-font-heading)' }}>
          Shopping Cart
        </h1>

        {cartItems.length > 0 ? (
          /* Cart active grid view */
          <div className="row g-4">
            {/* Cart Items List */}
            <div className="col-lg-8">
              <div className="d-flex flex-column">
                {cartItems.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onQuantityChange={handleQuantityChange}
                    onRemove={handleRemove}
                    onMoveToWishlist={handleMoveToWishlist}
                  />
                ))}
              </div>
            </div>

            {/* Cart Order Summary Column */}
            <div className="col-lg-4">
              <CartSummary
                totalItems={totalItems}
                subtotal={subtotal}
                discount={discount}
                shipping={shipping}
                tax={tax}
                grandTotal={grandTotal}
                couponCode={couponCode}
                setCouponCode={setCouponCode}
                onApplyCoupon={handleApplyCoupon}
                couponMessage={couponMessage}
                couponSuccess={couponSuccess}
                onClearCart={handleClearCart}
                onProceed={handleProceed}
              />
            </div>
          </div>
        ) : (
          /* Cart empty view */
          <div className="bg-white border rounded-3 p-5 text-center shadow-sm my-5">
            <div className="text-primary mb-4">
              <div 
                className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto shadow-sm"
                style={{ width: '100px', height: '100px', color: 'var(--velora-primary)' }}
              >
                <FiShoppingBag size={48} className="opacity-50" />
              </div>
            </div>
            <h2 className="fw-bold mb-2">Your Cart is Empty</h2>
            <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '400px', fontSize: '0.95rem', lineHeight: '1.6' }}>
              Looks like you haven't added any items to your shopping cart yet. Browse our curated collection and discover premium additions today.
            </p>
            <button onClick={() => navigate('/shop')} className="btn btn-velora d-inline-flex align-items-center gap-2 py-3 px-4">
              <FiArrowLeft /> Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;

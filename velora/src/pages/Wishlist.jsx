import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import WishlistSummary from '../components/wishlist/WishlistSummary';
import WishlistItemCard from '../components/wishlist/WishlistItemCard';
import EmptyWishlist from '../components/wishlist/EmptyWishlist';
import RecommendedProducts from '../components/wishlist/RecommendedProducts';

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlist, removeFromWishlist, moveToCart } = useApp();

  // Enrich wishlist products with stock status for realistic summary calculations
  const enrichedWishlist = wishlist.map((item) => {
    let stockStatus = 'In Stock';
    if (item.id === 104) {
      stockStatus = 'Out of Stock';
    } else if (item.id === 106) {
      stockStatus = 'Low Stock';
    }
    return { ...item, stockStatus };
  });

  const handleAddToCart = (product) => {
    moveToCart(product);
    alert(`"${product.name}" has been added to your shopping cart!`);
  };

  const handleRemoveFromWishlist = (id, name) => {
    removeFromWishlist(id);
    alert(`"${name}" has been removed from your wishlist.`);
  };

  const handleViewDetails = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      {/* Breadcrumb Navigation Bar */}
      <div className="bg-white border-bottom py-3 mb-4">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 small">
              <li className="breadcrumb-item">
                <Link to="/" className="text-decoration-none text-muted">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/shop" className="text-decoration-none text-muted">Shop</Link>
              </li>
              <li className="breadcrumb-item active text-dark" aria-current="page">
                Wishlist
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container">
        {/* Page Title Header */}
        <div className="mb-4">
          <h1 className="h2 fw-bold text-dark" style={{ fontFamily: 'var(--velora-font-heading)' }}>
            My Wishlist
          </h1>
          <p className="text-secondary small mb-0">Manage your saved collections and favorites</p>
        </div>

        {enrichedWishlist.length > 0 ? (
          <div>
            {/* 1. Summary Box */}
            <WishlistSummary items={enrichedWishlist} />

            {/* 2. Items Grid */}
            <div className="row g-4">
              {enrichedWishlist.map((item) => (
                <div key={item.id} className="col-12 col-md-6 col-lg-4">
                  <WishlistItemCard 
                    product={item}
                    onAddToCart={handleAddToCart}
                    onRemove={handleRemoveFromWishlist}
                    onView={handleViewDetails}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* 3. Empty Wishlist State */
          <EmptyWishlist />
        )}

        {/* 4. Product Recommendations section */}
        <RecommendedProducts wishlistItems={enrichedWishlist} />
      </div>
    </div>
  );
};

export default Wishlist;

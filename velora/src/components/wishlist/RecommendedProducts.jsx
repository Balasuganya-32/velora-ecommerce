import React from 'react';
import { products } from '../../dummyData/dummyData';
import ProductCard from '../common/ProductCard';

/**
 * RecommendedProducts displays a section of suggested items below the wishlist.
 *
 * @param {object} props
 * @param {Array} props.wishlistItems - Current items in the wishlist to exclude from recommendations.
 */
const RecommendedProducts = ({ wishlistItems = [] }) => {
  const wishlistIds = wishlistItems.map((item) => item.id);

  // Exclude items already in wishlist and select up to 4 items
  const recommendedList = products
    .filter((product) => !wishlistIds.includes(product.id))
    .slice(0, 4);

  if (recommendedList.length === 0) {
    return null; // In case no items are left to recommend
  }

  return (
    <div className="mt-5 pt-4">
      {/* Heading */}
      <div className="mb-4">
        <h3 className="fs-4 fw-bold text-dark mb-1" style={{ fontFamily: 'var(--velora-font-heading)' }}>
          Recommended For You
        </h3>
        <p className="text-secondary small mb-0">Discover additions selected to match your style preferences</p>
      </div>

      {/* Grid of Recommended Product Cards */}
      <div className="row g-4">
        {recommendedList.map((product) => (
          <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedProducts;

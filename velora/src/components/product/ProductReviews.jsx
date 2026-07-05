import React from 'react';
import { FiStar } from 'react-icons/fi';
import { reviews } from '../../dummyData/dummyData';

const ProductReviews = ({ product }) => {
  // Helper to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    const floorRating = Math.round(rating);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FiStar 
          key={i} 
          className={i <= floorRating ? "rating-stars fill-current" : "text-muted opacity-40"}
          style={i <= floorRating ? { fill: 'var(--velora-yellow)', color: 'var(--velora-yellow)' } : {}}
        />
      );
    }
    return stars;
  };

  // Mock Rating Distribution
  const ratingDistribution = [
    { stars: 5, percentage: 80, count: 114 },
    { stars: 4, percentage: 14, count: 20 },
    { stars: 3, percentage: 4, count: 6 },
    { stars: 2, percentage: 1, count: 1 },
    { stars: 1, percentage: 1, count: 1 }
  ];

  return (
    <div className="bg-white border rounded-3 p-4 shadow-sm my-5">
      <h3 className="fs-4 fw-bold mb-4 text-dark" style={{ fontFamily: 'var(--velora-font-heading)' }}>
        Customer Feedback
      </h3>

      <div className="row g-4 mb-5 border-bottom pb-4">
        {/* Left Side Score Panel */}
        <div className="col-md-4 text-center d-flex flex-column align-items-center justify-content-center border-end border-light">
          <div className="display-4 fw-extrabold text-dark">{product.rating}</div>
          <div className="d-flex gap-1 fs-5 my-2">
            {renderStars(product.rating)}
          </div>
          <p className="text-secondary small">Based on {product.reviewCount} verified reviews</p>
        </div>

        {/* Right Side Progress Bars */}
        <div className="col-md-8 px-md-4">
          <div className="d-flex flex-column gap-2">
            {ratingDistribution.map((row) => (
              <div key={row.stars} className="d-flex align-items-center gap-3">
                <span className="text-dark small fw-semibold" style={{ width: '45px' }}>{row.stars} Star</span>
                <div className="progress flex-grow-1" style={{ height: '8px', borderRadius: '4px', backgroundColor: '#f3f4f6' }}>
                  <div 
                    className="progress-bar bg-primary" 
                    role="progressbar" 
                    style={{ width: `${row.percentage}%`, borderRadius: '4px' }} 
                    aria-valuenow={row.percentage} 
                    aria-valuemin="0" 
                    aria-valuemax="100"
                  ></div>
                </div>
                <span className="text-muted small" style={{ width: '40px', textAlign: 'right' }}>{row.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews Cards List */}
      <div>
        <h4 className="fs-5 fw-bold mb-4 text-dark">Most Helpful Customer Reviews</h4>
        
        <div className="d-flex flex-column gap-4">
          {reviews.map((review) => (
            <div key={review.id} className="pb-4 border-bottom border-light">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                
                {/* User Avatar + Name */}
                <div className="d-flex align-items-center gap-3">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="rounded-circle border"
                    style={{ width: '44px', height: '44px', objectFit: 'cover' }}
                  />
                  <div>
                    <h5 className="fs-6 fw-bold mb-0 text-dark">{review.name}</h5>
                    <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill py-0.5 px-2" style={{ fontSize: '0.7rem', fontWeight: '600' }}>
                      {review.role}
                    </span>
                  </div>
                </div>

                {/* Stars and Date */}
                <div className="d-flex flex-column align-items-sm-end gap-1">
                  <div className="d-flex gap-0.5">
                    {renderStars(review.rating)}
                  </div>
                  <span className="text-muted small" style={{ fontSize: '0.8rem' }}>{review.date}</span>
                </div>

              </div>

              {/* Comment Content */}
              <p className="text-secondary mb-0 mt-3" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default ProductReviews;

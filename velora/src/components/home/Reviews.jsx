import React from 'react';
import { FiStar } from 'react-icons/fi';
import { FaQuoteRight } from 'react-icons/fa';
import { reviews } from '../../dummyData/dummyData';

const Reviews = () => {
  // Helper to render rating stars
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FiStar 
          key={i} 
          className={i <= rating ? "rating-stars fill-current" : "text-muted opacity-40"}
          style={i <= rating ? { fill: 'var(--velora-yellow)', color: 'var(--velora-yellow)' } : {}}
        />
      );
    }
    return stars;
  };

  return (
    <section className="section-padding bg-light">
      <div className="container">
        {/* Section Heading */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-6 text-center">
            <span className="text-primary fw-bold text-uppercase tracking-wider small">Testimonials</span>
            <h2 className="display-6 fw-bold mt-2 mb-3">Customer Stories</h2>
            <p className="text-secondary">
              Read real product and delivery feedback shared by our certified global community members.
            </p>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="row g-4">
          {reviews.map((review) => (
            <div key={review.id} className="col-lg-4 col-md-6 col-12">
              <div className="velora-card testimonial-card d-flex flex-column justify-content-between h-100">
                {/* Decorative Quote Icon */}
                <FaQuoteRight className="quote-icon" />

                {/* Content */}
                <div>
                  {/* Stars */}
                  <div className="d-flex gap-1 mb-3">
                    {renderStars(review.rating)}
                  </div>
                  
                  {/* Comment */}
                  <p className="text-secondary mb-4 italic" style={{ fontSize: '0.95rem', lineHeight: '1.6', fontStyle: 'italic' }}>
                    "{review.comment}"
                  </p>
                </div>

                {/* User Info */}
                <div className="d-flex align-items-center gap-3 mt-auto pt-3 border-top border-light">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="testimonial-avatar"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="fs-6 fw-bold mb-0 text-dark">{review.name}</h4>
                    <div className="d-flex align-items-center gap-2">
                      <span className="text-muted small" style={{ fontSize: '0.8rem' }}>{review.role}</span>
                      <span className="text-muted" style={{ fontSize: '0.8rem' }}>•</span>
                      <span className="text-muted small" style={{ fontSize: '0.8rem' }}>{review.date}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;

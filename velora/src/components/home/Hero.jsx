import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiPlay } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="bg-light py-5 py-lg-0 overflow-hidden position-relative" style={{ minHeight: 'calc(95vh - 78px)', display: 'flex', alignItems: 'center' }}>
      {/* Decorative Blur Blobs */}
      <div 
        className="position-absolute rounded-circle bg-primary opacity-10" 
        style={{ width: '400px', height: '400px', top: '-10%', right: '-10%', filter: 'blur(80px)' }}
      ></div>
      <div 
        className="position-absolute rounded-circle bg-info opacity-10" 
        style={{ width: '300px', height: '300px', bottom: '-10%', left: '-10%', filter: 'blur(60px)' }}
      ></div>

      <div className="container position-relative">
        <div className="row align-items-center g-5">
          {/* Left Text Column */}
          <div className="col-lg-6 text-center text-lg-start">
            <span className="badge badge-velora badge-velora-primary mb-3">
              ✨ New Season Collection Live
            </span>
            <h1 className="display-4 fw-extrabold text-dark mb-4 lh-sm" style={{ fontFamily: 'var(--velora-font-heading)', letterSpacing: '-0.03em' }}>
              Redefining Elegance for the <span className="text-gradient">Modern Minimalist</span>
            </h1>
            <p className="lead text-secondary mb-5" style={{ fontSize: '1.15rem', lineHeight: '1.7' }}>
              Experience handpicked collections combining ergonomic design, eco-friendly materials, and timeless aesthetic details. Make everyday living exceptionally refined.
            </p>
            
            <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3">
              <Link to="/shop" className="btn btn-velora d-inline-flex align-items-center justify-content-center gap-2">
                Explore Collection <FiArrowRight />
              </Link>
              <Link to="/about" className="btn btn-velora-outline d-inline-flex align-items-center justify-content-center gap-2">
                Our Story <FiPlay size={16} />
              </Link>
            </div>

            {/* Micro Stats Row */}
            <div className="row mt-5 pt-4 border-top border-2 border-white d-none d-sm-flex">
              <div className="col-4">
                <div className="fs-3 fw-bold text-dark">14k+</div>
                <div className="text-muted small">Happy Customers</div>
              </div>
              <div className="col-4">
                <div className="fs-3 fw-bold text-dark">250+</div>
                <div className="text-muted small">Premium Brands</div>
              </div>
              <div className="col-4">
                <div className="fs-3 fw-bold text-dark">4.9★</div>
                <div className="text-muted small">Average Rating</div>
              </div>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="col-lg-6">
            <div className="position-relative mx-auto" style={{ maxWidth: '500px' }}>
              {/* Solid Premium Main Image */}
              <div className="position-relative overflow-hidden rounded-3 shadow-lg" style={{ borderRadius: '24px', transform: 'rotate(-2deg)' }}>
                <img 
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&auto=format&fit=crop&q=80" 
                  alt="Premium Lifestyle Collection" 
                  className="w-100 object-fit-cover"
                  style={{ height: '480px' }}
                />
              </div>

              {/* Floating Glassmorphic Stat Badge */}
              <div 
                className="position-absolute bg-white bg-opacity-75 backdrop-blur shadow-lg p-3 rounded-3 d-flex align-items-center gap-3 border border-white"
                style={{ 
                  bottom: '10%', 
                  left: '-5%', 
                  borderRadius: '16px', 
                  backdropFilter: 'blur(10px)',
                  transform: 'rotate(4deg)'
                }}
              >
                <div className="bg-primary text-white p-2 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                  ★
                </div>
                <div>
                  <div className="fw-bold text-dark small">Top Rated Seller</div>
                  <div className="text-muted" style={{ fontSize: '0.75rem' }}>99.4% Feedback Score</div>
                </div>
              </div>

              {/* Floating Mini Product Circle Card */}
              <div 
                className="position-absolute d-none d-md-block bg-white shadow-lg p-2 rounded-circle"
                style={{ 
                  top: '15%', 
                  right: '-10%', 
                  width: '90px', 
                  height: '90px'
                }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=120&auto=format&fit=crop&q=80" 
                  alt="Product Thumbnail" 
                  className="w-100 h-100 rounded-circle object-fit-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

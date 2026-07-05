import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiAward, FiHeart, FiShield } from 'react-icons/fi';

const About = () => {
  return (
    <div className="bg-light min-vh-100 py-4">
      {/* Breadcrumb */}
      <div className="bg-white border-bottom py-3 mb-4">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 small">
              <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Our Story</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Main Section */}
      <div className="container py-4">
        {/* Intro Manifesto */}
        <div className="row align-items-center g-5 mb-5 pb-4">
          <div className="col-lg-6">
            <span className="badge badge-velora badge-velora-primary mb-3">
              🌿 Designed with Purpose
            </span>
            <h1 className="display-4 fw-extrabold text-dark mb-4 lh-sm" style={{ fontFamily: 'var(--velora-font-heading)', letterSpacing: '-0.02em' }}>
              We believe in <span className="text-gradient">thoughtful simplicity</span>.
            </h1>
            <p className="lead text-secondary mb-4" style={{ fontSize: '1.15rem', lineHeight: '1.7' }}>
              At Velora, we design everyday items that elevate your daily routine. By stripping away the unnecessary, we focus on what truly matters: ergonomic durability, premium eco-friendly materials, and timeless aesthetic beauty.
            </p>
            <p className="text-muted mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
              Founded in 2026, Velora began as a collaboration between modular product designers and sustainable material researchers. Our mission is to challenge the cycle of disposable consumer goods by engineering products that are built to perform and crafted to last.
            </p>
          </div>
          <div className="col-lg-6">
            <div className="overflow-hidden rounded-3 shadow-md" style={{ borderRadius: 'var(--velora-radius-lg)', height: '400px' }}>
              <img 
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80" 
                alt="Velora Craftsmanship Studio" 
                className="w-100 h-100 object-fit-cover"
              />
            </div>
          </div>
        </div>

        {/* Core Values Section */}
        <div className="bg-white border rounded-3 p-4 p-md-5 shadow-sm mb-5">
          <div className="text-center mb-5">
            <h2 className="fs-2 fw-bold text-dark mb-2" style={{ fontFamily: 'var(--velora-font-heading)' }}>
              Our Design Philosophy
            </h2>
            <p className="text-secondary mx-auto mb-0" style={{ maxWidth: '500px', fontSize: '0.95rem' }}>
              Every item we launch passes through a strict evaluation checklist based on our three core design values.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="d-flex flex-column gap-3 p-3">
                <div className="feature-icon-wrapper" style={{ width: '50px', height: '50px', fontSize: '1.25rem' }}>
                  <FiAward />
                </div>
                <h3 className="fs-5 fw-bold text-dark mb-1">Premium Craftsmanship</h3>
                <p className="text-secondary small mb-0" style={{ lineHeight: '1.6' }}>
                  We collaborate with premium artisanal workshops and precision engineering labs to ensure every stitch, seam, and component behaves flawlessly.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="d-flex flex-column gap-3 p-3">
                <div className="feature-icon-wrapper" style={{ width: '50px', height: '50px', fontSize: '1.25rem' }}>
                  <FiShield />
                </div>
                <h3 className="fs-5 fw-bold text-dark mb-1">Sustainable Sourcing</h3>
                <p className="text-secondary small mb-0" style={{ lineHeight: '1.6' }}>
                  From top-grain biodegradable leather to recycled aluminum and ceramic coatings, we select materials that optimize durability and minimize carbon footprint.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="d-flex flex-column gap-3 p-3">
                <div className="feature-icon-wrapper" style={{ width: '50px', height: '50px', fontSize: '1.25rem' }}>
                  <FiHeart />
                </div>
                <h3 className="fs-5 fw-bold text-dark mb-1">Timeless Aesthetics</h3>
                <p className="text-secondary small mb-0" style={{ lineHeight: '1.6' }}>
                  We avoid short-lived seasonal trends. Instead, our design language focuses on clean curves, muted elegant tones, and utility-driven modular forms.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="newsletter-banner text-center py-5">
          <div className="mx-auto" style={{ maxWidth: '600px' }}>
            <h2 className="display-6 fw-bold text-white mb-3" style={{ fontFamily: 'var(--velora-font-heading)' }}>
              Experience the Velora Standard
            </h2>
            <p className="text-white-50 mb-4 px-3" style={{ fontSize: '1.05rem' }}>
              Explore our curated lines and invest in products designed for modern, efficient living.
            </p>
            <Link to="/shop" className="btn btn-light d-inline-flex align-items-center gap-2 py-3 px-4 fw-bold">
              Explore Our Collection <FiArrowRight />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;

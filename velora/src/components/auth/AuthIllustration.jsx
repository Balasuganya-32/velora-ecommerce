import React from 'react';
import { FiCheckCircle, FiShield, FiTruck } from 'react-icons/fi';

/**
 * AuthIllustration is the visual side panel displayed next to the authentication form on desktop screens.
 */
const AuthIllustration = () => {
  return (
    <div 
      className="d-none d-lg-flex flex-column justify-content-between p-5 text-white position-relative overflow-hidden h-100"
      style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #3b82f6 100%)',
        minHeight: '600px',
        borderRadius: 'var(--velora-radius-lg) 0 0 var(--velora-radius-lg)',
      }}
    >
      {/* Glow Blur Blobs */}
      <div 
        className="position-absolute bg-white opacity-10 rounded-circle" 
        style={{ width: '300px', height: '300px', top: '-10%', left: '-10%', filter: 'blur(50px)', zIndex: 0 }}
      ></div>
      <div 
        className="position-absolute bg-info opacity-10 rounded-circle" 
        style={{ width: '250px', height: '250px', bottom: '-5%', right: '-5%', filter: 'blur(40px)', zIndex: 0 }}
      ></div>

      {/* Brand Header */}
      <div className="position-relative" style={{ zIndex: 1 }}>
        <h2 className="fs-3 fw-extrabold tracking-tight" style={{ fontFamily: 'var(--velora-font-heading)' }}>
          VELORA
        </h2>
        <span className="small text-white-50">E-Commerce Design Studio</span>
      </div>

      {/* Center Pitch Content */}
      <div className="position-relative my-auto py-5" style={{ zIndex: 1 }}>
        <h3 className="display-6 fw-bold mb-4" style={{ fontFamily: 'var(--velora-font-heading)', lineHeight: '1.25' }}>
          Discover the Art of <span className="text-info">Minimal Living</span>
        </h3>
        <p className="text-white-50 mb-5 fs-6" style={{ lineHeight: '1.6' }}>
          Join our global community of modern minimalists. Access exclusive curated lines, personalized recommendations, and premium members-only benefits.
        </p>

        {/* Feature List */}
        <div className="d-flex flex-column gap-3">
          <div className="d-flex align-items-center gap-3">
            <div className="bg-white bg-opacity-10 p-2 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
              <FiCheckCircle size={18} className="text-info" />
            </div>
            <div className="text-start">
              <h5 className="h6 fw-bold mb-0">Handpicked Quality</h5>
              <span className="small text-white-50" style={{ fontSize: '0.75rem' }}>Meticulously curated premium collections</span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            <div className="bg-white bg-opacity-10 p-2 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
              <FiShield size={18} className="text-info" />
            </div>
            <div className="text-start">
              <h5 className="h6 fw-bold mb-0">Sustainable Materials</h5>
              <span className="small text-white-50" style={{ fontSize: '0.75rem' }}>Ethically sourced, highly durable designs</span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            <div className="bg-white bg-opacity-10 p-2 rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px' }}>
              <FiTruck size={18} className="text-info" />
            </div>
            <div className="text-start">
              <h5 className="h6 fw-bold mb-0">Premium Secure Delivery</h5>
              <span className="small text-white-50" style={{ fontSize: '0.75rem' }}>Fast, trackable shipping and hassle-free returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Meta */}
      <div className="position-relative small text-white-50" style={{ zIndex: 1 }}>
        <p className="mb-0">© 2026 Velora E-Commerce. All rights reserved.</p>
      </div>
    </div>
  );
};

export default AuthIllustration;

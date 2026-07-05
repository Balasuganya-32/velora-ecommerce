import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

/**
 * EmptyWishlist displays a beautiful placeholder state when the wishlist is empty.
 */
const EmptyWishlist = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white border rounded-3 p-5 text-center shadow-sm my-4 text-center">
      {/* Premium SVG Illustration Placeholder */}
      <div className="mb-4">
        <svg 
          width="200" 
          height="160" 
          viewBox="0 0 200 160" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg" 
          className="mx-auto"
        >
          {/* Subtle Background Glow Circle */}
          <circle cx="100" cy="80" r="50" fill="rgba(26, 86, 219, 0.05)" />
          
          {/* Floating Hearts */}
          <path 
            d="M35 50C35 45.5817 38.5817 42 43 42C47.4183 42 51 45.5817 51 50C51 56 43 62 43 62C43 62 35 56 35 50Z" 
            fill="rgba(26, 86, 219, 0.15)" 
          />
          <path 
            d="M150 110C150 106.686 152.686 104 156 104C159.314 104 162 106.686 162 110C162 114.5 156 119 156 119C156 119 150 114.5 150 110Z" 
            fill="rgba(26, 86, 219, 0.2)" 
          />
          
          {/* Handdrawn Heart Envelope Outline */}
          <rect x="50" y="45" width="100" height="70" rx="8" fill="#FFFFFF" stroke="var(--velora-primary)" strokeWidth="3" />
          <path d="M50 55L100 85L150 55" stroke="var(--velora-primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Giant Heart inside the envelope representing wishlist items */}
          <path 
            d="M100 95C100 95 85 82 85 70C85 61.7157 91.7157 55 100 55C108.284 55 115 61.7157 115 70C115 82 100 95 100 95Z" 
            fill="var(--velora-primary)" 
            stroke="var(--velora-primary)" 
            strokeWidth="1.5" 
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h2 className="fw-bold mb-2 text-dark">Your Wishlist is Empty</h2>
      <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '440px', fontSize: '0.95rem', lineHeight: '1.6' }}>
        Explore our curated collection of premium electronics, design-centric apparel, and eco-friendly home living accessories. Heart your favorites to save them here!
      </p>

      {/* Action Button (Royal Blue Theme) */}
      <button 
        onClick={() => navigate('/shop')} 
        className="btn btn-primary d-inline-flex align-items-center gap-2 py-3 px-4 shadow-sm"
        style={{ 
          borderRadius: 'var(--velora-radius-md)', 
          backgroundColor: 'var(--velora-primary)', 
          borderColor: 'var(--velora-primary)' 
        }}
      >
        Continue Shopping <FiArrowRight />
      </button>
    </div>
  );
};

export default EmptyWishlist;

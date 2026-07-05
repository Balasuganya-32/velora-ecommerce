import React, { useState } from 'react';
import { FiMail } from 'react-icons/fi';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
      setEmail('');
      setTimeout(() => setIsSubmitted(false), 5000);
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="container">
        <div className="newsletter-banner shadow-lg text-center text-lg-start">
          <div className="row align-items-center g-4">
            
            {/* Header Column */}
            <div className="col-lg-6 px-lg-5">
              <span className="badge badge-velora badge-velora-primary bg-white bg-opacity-10 text-white border-0 mb-3 px-3">
                Join the Club
              </span>
              <h2 className="display-6 fw-bold text-white mb-3" style={{ fontFamily: 'var(--velora-font-heading)' }}>
                Get 15% Off Your First Order
              </h2>
              <p className="text-white-50 mb-0" style={{ fontSize: '1.05rem', maxWidth: '500px' }}>
                Subscribe to our newsletter for exclusive collections previews, members-only promotions, and updates on sustainable living.
              </p>
            </div>

            {/* Form Column */}
            <div className="col-lg-6 px-lg-5">
              {isSubmitted ? (
                <div className="alert alert-success border-0 bg-white bg-opacity-20 text-white rounded-3 p-4 shadow-sm" role="alert">
                  <h4 className="alert-heading fw-bold mb-1">🎉 Thank You for Subscribing!</h4>
                  <p className="mb-0 small">Please check your inbox. Your 15% discount code is on the way.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="d-flex flex-column flex-sm-row gap-2">
                  <div className="input-group flex-grow-1">
                    <span className="input-group-text border-0 bg-white text-muted px-3" style={{ borderTopLeftRadius: 'var(--velora-radius-md)', borderBottomLeftRadius: 'var(--velora-radius-md)' }}>
                      <FiMail size={18} />
                    </span>
                    <input
                      type="email"
                      className="form-control form-control-velora border-0 bg-white text-dark py-3 ps-1"
                      style={{ borderTopLeftRadius: '0', borderBottomLeftRadius: '0' }}
                      placeholder="Enter your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      aria-label="Email address"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="btn btn-light text-primary fw-bold py-3 px-4 shadow-sm"
                    style={{ borderRadius: 'var(--velora-radius-md)' }}
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;

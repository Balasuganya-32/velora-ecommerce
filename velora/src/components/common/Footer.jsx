import React from 'react';
import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { FaCcVisa, FaCcMastercard, FaCcPaypal, FaCcApplePay } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer-velora pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row g-4">
          {/* Brand Info */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fs-3 fw-bold mb-3 text-white">VELORA</h5>
            <p className="mb-4 text-secondary" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
              Experience the pinnacle of online shopping. We offer carefully selected, premium collections tailored to modern life, emphasizing high quality, sustainability, and exceptional design.
            </p>
            <div className="d-flex">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-circle-link" aria-label="Facebook">
                <FiFacebook size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-circle-link" aria-label="Instagram">
                <FiInstagram size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-circle-link" aria-label="Twitter">
                <FiTwitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 col-6">
            <h5 className="fw-semibold mb-3 text-white">Quick Links</h5>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.9rem' }}>
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/shop" className="footer-link">Shop All</Link></li>
              <li><Link to="/about" className="footer-link">About Us</Link></li>
              <li><Link to="/blog" className="footer-link">Latest Blog</Link></li>
              <li><Link to="/contact" className="footer-link">Contact Support</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="col-lg-2 col-md-6 col-6">
            <h5 className="fw-semibold mb-3 text-white">Categories</h5>
            <ul className="list-unstyled d-flex flex-column gap-2" style={{ fontSize: '0.9rem' }}>
              <li><Link to="/shop?category=fashion" className="footer-link">Fashion & Apparel</Link></li>
              <li><Link to="/shop?category=electronics" className="footer-link">Smart Electronics</Link></li>
              <li><Link to="/shop?category=home-living" className="footer-link">Home & Living</Link></li>
              <li><Link to="/shop?category=beauty" className="footer-link">Beauty & Cosmetics</Link></li>
              <li><Link to="/shop?category=fitness" className="footer-link">Fitness & Sport</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-semibold mb-3 text-white">Store Location</h5>
            <ul className="list-unstyled d-flex flex-column gap-3 text-secondary" style={{ fontSize: '0.9rem' }}>
              <li className="d-flex align-items-start gap-2">
                <FiMapPin className="text-primary mt-1" size={16} />
                <span>100 Innovation Way, Suite 400, New York, NY 10001, USA</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiPhone className="text-primary" size={16} />
                <span>+1 (555) 019-2834</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiMail className="text-primary" size={16} />
                <span>support@velora.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4 border-secondary opacity-25" />

        {/* Footer Bottom */}
        <div className="row align-items-center g-3">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0 text-secondary" style={{ fontSize: '0.85rem' }}>
              &copy; {new Date().getFullYear()} Velora Inc. All rights reserved. Crafted for excellence.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="d-inline-flex gap-3 text-white-50 opacity-75">
              <FaCcVisa size={28} title="Visa" />
              <FaCcMastercard size={28} title="MasterCard" />
              <FaCcPaypal size={28} title="PayPal" />
              <FaCcApplePay size={28} title="Apple Pay" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

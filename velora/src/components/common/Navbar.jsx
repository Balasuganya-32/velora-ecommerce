import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiSearch, FiHeart, FiShoppingBag, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { useApp } from '../../hooks/useApp';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isNavOpen, setIsNavOpen] = useState(false);
  const { cartCount, wishlistCount } = useApp();
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light sticky-top navbar-velora py-3">
      <div className="container">
        {/* Brand Logo */}
        <Link className="navbar-brand fs-3 fw-bold tracking-tight text-gradient" to="/">
          VELORA
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0 p-2"
          type="button"
          onClick={() => setIsNavOpen(!isNavOpen)}
          aria-expanded={isNavOpen}
          aria-label="Toggle navigation"
        >
          {isNavOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        {/* Collapsible Content */}
        <div className={`collapse navbar-collapse ${isNavOpen ? 'show' : ''}`} id="navbarContent">
          {/* Navigation Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4">
            <li className="nav-item">
              <NavLink 
                to="/" 
                className={({ isActive }) => `nav-link nav-link-velora ${isActive ? 'active' : ''}`}
                end
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/shop" 
                className={({ isActive }) => `nav-link nav-link-velora ${isActive ? 'active' : ''}`}
              >
                Shop
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/categories" 
                className={({ isActive }) => `nav-link nav-link-velora ${isActive ? 'active' : ''}`}
              >
                Categories
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                to="/about" 
                className={({ isActive }) => `nav-link nav-link-velora ${isActive ? 'active' : ''}`}
              >
                About Us
              </NavLink>
            </li>
          </ul>

          {/* Search Bar - Center/Right */}
          <form className="d-flex mx-lg-4 my-2 my-lg-0 flex-grow-1 max-width-md" onSubmit={handleSearchSubmit} style={{ maxWidth: '400px' }}>
            <div className="input-group">
              <input
                type="text"
                className="form-control form-control-velora border-end-0 bg-light"
                placeholder="Search products, brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search"
              />
              <button className="btn btn-outline-secondary border-start-0 bg-light text-muted border-gray-300" type="submit">
                <FiSearch size={18} />
              </button>
            </div>
          </form>

          {/* User Actions */}
          <div className="d-flex align-items-center gap-3 ms-lg-2">
            <Link to="/wishlist" className="btn-icon-velora" aria-label="Wishlist">
              <FiHeart size={22} />
              {wishlistCount > 0 && <span className="badge-count">{wishlistCount}</span>}
            </Link>

            <Link to="/cart" className="btn-icon-velora" aria-label="Cart">
              <FiShoppingBag size={22} />
              {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
            </Link>

            <Link to="/profile" className="btn-icon-velora" aria-label="Profile">
              <FiUser size={22} />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

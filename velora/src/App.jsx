import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Profile from './pages/Profile';
import Categories from './pages/Categories';
import About from './pages/About';

// Scroll to top helper when navigating to different routes
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant' // Instant scroll on page switches
    });
  }, [pathname]);

  return null;
};



const App = () => {
  return (
    <Router>
      {/* Scroll Restorer */}
      <ScrollToTop />
      
      {/* Global Header */}
      <Navbar />
      
      {/* Routing Configuration */}
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/about" element={<About />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Home />} /> {/* Fallback redirect to Home */}
        </Routes>
      </div>
      
      {/* Global Footer */}
      <Footer />
    </Router>
  );
};

export default App;

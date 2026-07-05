import React from 'react';
import Hero from '../components/home/Hero';
import FeaturedCategories from '../components/home/FeaturedCategories';
import FeaturedProducts from '../components/home/FeaturedProducts';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Reviews from '../components/home/Reviews';
import Newsletter from '../components/home/Newsletter';

const Home = () => {
  return (
    <main className="main-content">
      {/* 1. Hero Section */}
      <Hero />
      
      {/* 2. Featured Categories Section */}
      <FeaturedCategories />
      
      {/* 3. Featured Products Section */}
      <FeaturedProducts />
      
      {/* 4. Why Choose Us Section */}
      <WhyChooseUs />
      
      {/* 5. Customer Reviews Section */}
      <Reviews />
      
      {/* 6. Newsletter Section */}
      <Newsletter />
    </main>
  );
};

export default Home;

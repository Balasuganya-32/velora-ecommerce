import React from 'react';
import { useNavigate } from 'react-router-dom';
import { categories } from '../../dummyData/dummyData';

const FeaturedCategories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (slug) => {
    navigate(`/shop?category=${slug}`);
  };

  return (
    <section className="section-padding bg-white">
      <div className="container">
        {/* Section Heading */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-6 text-center">
            <span className="text-primary fw-bold text-uppercase tracking-wider small">Collections</span>
            <h2 className="display-6 fw-bold mt-2 mb-3">Shop by Category</h2>
            <p className="text-secondary">
              Explore our hand-selected categories designed to suit your active lifestyle and aesthetic preferences.
            </p>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="row g-4 justify-content-center">
          {categories.map((category) => (
            <div 
              key={category.id} 
              className="col-lg-2 col-md-4 col-sm-6 col-12"
              onClick={() => handleCategoryClick(category.slug)}
            >
              <div className="category-card">
                <div className="category-circle-wrapper">
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    loading="lazy"
                  />
                </div>
                <h5 className="fs-6 category-name mb-1">{category.name}</h5>
                <span className="text-muted small">{category.itemCount}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;

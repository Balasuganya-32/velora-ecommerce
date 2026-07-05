import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { categories } from '../dummyData/dummyData';
import { FiChevronRight, FiGrid } from 'react-icons/fi';

const Categories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (slug) => {
    navigate(`/shop?category=${slug}`);
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      {/* Breadcrumb */}
      <div className="bg-white border-bottom py-3 mb-4">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 small">
              <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Product Categories</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container">
        {/* Section Heading */}
        <div className="text-center mb-5 mt-3">
          <span className="text-primary fw-bold text-uppercase tracking-wider small d-inline-flex align-items-center gap-2">
            <FiGrid /> Collections
          </span>
          <h1 className="display-5 fw-extrabold mt-2 mb-3 text-dark" style={{ fontFamily: 'var(--velora-font-heading)' }}>
            Curated Collections
          </h1>
          <p className="text-secondary mx-auto mb-0" style={{ maxWidth: '600px', fontSize: '1.05rem', lineHeight: '1.6' }}>
            Explore our meticulously crafted category lines. From premium audio wearables to sustainable home essentials, each collection is selected to inspire clean, modern living.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="row g-4 justify-content-center">
          {categories.map((category) => (
            <div key={category.id} className="col-12 col-md-6 col-lg-4">
              <div 
                className="card border-0 rounded-3 overflow-hidden shadow-sm position-relative text-white"
                onClick={() => handleCategoryClick(category.slug)}
                style={{ height: '320px', cursor: 'pointer', borderRadius: 'var(--velora-radius-lg)' }}
              >
                {/* Background Image with hover scale */}
                <div className="w-100 h-100 overflow-hidden position-absolute top-0 start-0 img-hover-scale" style={{ zIndex: 0 }}>
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="w-100 h-100 object-fit-cover"
                    loading="lazy"
                  />
                </div>

                {/* Dark Vignette Overlay */}
                <div 
                  className="w-100 h-100 position-absolute top-0 start-0"
                  style={{ 
                    zIndex: 1, 
                    background: 'linear-gradient(to bottom, rgba(17, 24, 39, 0.1) 0%, rgba(17, 24, 39, 0.75) 100%)' 
                  }}
                ></div>

                {/* Card Content Overlay */}
                <div className="position-absolute bottom-0 start-0 p-4 w-100" style={{ zIndex: 2 }}>
                  <span className="badge bg-white bg-opacity-20 text-white rounded-pill mb-2 px-3 py-1.5" style={{ fontSize: '0.75rem', backdropFilter: 'blur(5px)' }}>
                    {category.itemCount}
                  </span>
                  <h3 className="h3 fw-bold mb-3 text-white" style={{ fontFamily: 'var(--velora-font-heading)' }}>
                    {category.name}
                  </h3>
                  <div className="d-inline-flex align-items-center gap-1 fw-semibold text-white-50 border-bottom border-transparent hover-border-white pb-0.5" style={{ fontSize: '0.9rem', transition: 'all 0.3s' }}>
                    Explore Catalog <FiChevronRight />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;

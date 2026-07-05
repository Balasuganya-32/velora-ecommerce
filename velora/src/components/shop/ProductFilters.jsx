import React from 'react';
import { categories } from '../../dummyData/dummyData';
import { FiX } from 'react-icons/fi';

const ProductFilters = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  onReset
}) => {
  return (
    <div className="d-flex flex-column gap-4 p-1">
      {/* Search Filter */}
      <div>
        <h4 className="fs-6 fw-bold mb-3 text-uppercase text-muted" style={{ letterSpacing: '0.05em', fontSize: '0.8rem' }}>
          Search Keywords
        </h4>
        <input
          type="text"
          className="form-control form-control-velora bg-light"
          placeholder="Type keywords..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="fs-6 fw-bold mb-3 text-uppercase text-muted" style={{ letterSpacing: '0.05em', fontSize: '0.8rem' }}>
          Product Categories
        </h4>
        <div className="d-flex flex-column gap-2">
          {/* All Categories Option */}
          <label className="d-flex align-items-center gap-2 cursor-pointer py-1" style={{ cursor: 'pointer' }}>
            <input
              type="radio"
              name="category"
              className="form-check-input"
              style={{ accentColor: 'var(--velora-primary)' }}
              checked={selectedCategory === ''}
              onChange={() => setSelectedCategory('')}
            />
            <span className={selectedCategory === '' ? 'fw-semibold text-primary' : 'text-dark'} style={{ fontSize: '0.95rem' }}>
              All Collections
            </span>
          </label>

          {/* Loop over categories from dummyData */}
          {categories.map((category) => (
            <label key={category.id} className="d-flex align-items-center gap-2 cursor-pointer py-1" style={{ cursor: 'pointer' }}>
              <input
                type="radio"
                name="category"
                className="form-check-input"
                style={{ accentColor: 'var(--velora-primary)' }}
                checked={selectedCategory === category.slug}
                onChange={() => setSelectedCategory(category.slug)}
              />
              <span className={selectedCategory === category.slug ? 'fw-semibold text-primary' : 'text-dark'} style={{ fontSize: '0.95rem' }}>
                {category.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h4 className="fs-6 fw-bold mb-0 text-uppercase text-muted" style={{ letterSpacing: '0.05em', fontSize: '0.8rem' }}>
            Price Range
          </h4>
          <span className="fw-semibold text-primary" style={{ fontSize: '0.9rem' }}>
            Up to ${maxPrice}
          </span>
        </div>
        <input
          type="range"
          className="form-range"
          style={{ accentColor: 'var(--velora-primary)' }}
          min="0"
          max="250"
          step="5"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
        />
        <div className="d-flex justify-content-between text-muted mt-1" style={{ fontSize: '0.75rem' }}>
          <span>$0</span>
          <span>$250</span>
        </div>
      </div>

      {/* Reset Button */}
      <button 
        onClick={onReset}
        className="btn btn-outline-secondary py-2 w-100 d-flex align-items-center justify-content-center gap-2"
        style={{ borderRadius: 'var(--velora-radius-md)' }}
      >
        <FiX size={16} /> Reset Filters
      </button>
    </div>
  );
};

export default ProductFilters;

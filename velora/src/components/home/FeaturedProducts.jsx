import React from 'react';
import { products } from '../../dummyData/dummyData';
import ProductCard from '../common/ProductCard';

const FeaturedProducts = () => {
  return (
    <section className="section-padding bg-light">
      <div className="container">
        {/* Section Heading */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-6 text-center">
            <span className="text-primary fw-bold text-uppercase tracking-wider small">Curated Collection</span>
            <h2 className="display-6 fw-bold mt-2 mb-3">Featured Products</h2>
            <p className="text-secondary">
              Discover our weekly handpicked highlights, showcasing excellence in design, efficiency, and comfort.
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="row g-4">
          {products.map((product) => (
            <div key={product.id} className="col-lg-4 col-md-6 col-12">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../dummyData/dummyData';
import ImageGallery from '../components/product/ImageGallery';
import ProductInfo from '../components/product/ProductInfo';
import ProductTabs from '../components/product/ProductTabs';
import ProductReviews from '../components/product/ProductReviews';
import ProductCard from '../components/common/ProductCard';
import { FiArrowLeft, FiInbox } from 'react-icons/fi';

// Custom gallery mapping to mock realistic detail layouts
const PRODUCT_GALLERIES = {
  101: [
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600&auto=format&fit=crop&q=80"
  ],
  102: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1434056886845-dac89ffd9b5d?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1468421870903-4df1664ac249?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80"
  ],
  103: [
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1577733966973-d680bfa24a06?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=600&auto=format&fit=crop&q=80"
  ],
  104: [
    "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1602928321679-560bb453f190?w=600&auto=format&fit=crop&q=80"
  ],
  105: [
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80"
  ],
  106: [
    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?w=600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=80"
  ]
};

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="container py-5 my-5 text-center section-padding">
        <div className="text-danger mb-3">
          <FiInbox size={48} className="opacity-50" />
        </div>
        <h2 className="fw-bold mb-2">Product Not Found</h2>
        <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '400px' }}>
          The product item you are looking for does not exist or has been removed from our catalog.
        </p>
        <Link to="/shop" className="btn btn-velora d-inline-flex align-items-center gap-2">
          <FiArrowLeft /> Back to Catalog
        </Link>
      </div>
    );
  }

  // Enrich product details
  const productImages = PRODUCT_GALLERIES[product.id] || [product.image];
  const enrichedProduct = {
    ...product,
    brand: product.id === 101 ? "SoundPro Labs" : product.id === 102 ? "Achron Watches" : product.id === 103 ? "UrbanGear" : product.id === 104 ? "AuraGlow" : product.id === 105 ? "AeroForm" : "Velora Smart Home",
    stockStatus: product.id === 106 ? "Low Stock" : "In Stock",
  };

  // Filter 4 related products (exclude current product).
  // If we don't have enough products in the same category, pad with other categories.
  const related = products
    .filter((p) => p.id !== product.id)
    .sort((a, b) => {
      // Prioritize same category
      if (a.category === product.category && b.category !== product.category) return -1;
      if (a.category !== product.category && b.category === product.category) return 1;
      return 0;
    })
    .slice(0, 4);

  return (
    <div className="bg-light min-vh-100 py-4">
      {/* Breadcrumb Navigation bar */}
      <div className="bg-white border-bottom py-3 mb-4">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 small">
              <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/shop" className="text-decoration-none">Shop</Link></li>
              <li className="breadcrumb-item active" aria-current="page">{product.name}</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container">
        {/* Main Info Box */}
        <div className="bg-white border rounded-3 p-4 p-md-5 shadow-sm">
          <div className="row g-5">
            {/* Left Gallery Column */}
            <div className="col-lg-6">
              <ImageGallery images={productImages} />
            </div>

            {/* Right Details Column */}
            <div className="col-lg-6">
              <ProductInfo product={enrichedProduct} />
            </div>
          </div>
        </div>

        {/* Technical specifications Tabs */}
        <ProductTabs product={enrichedProduct} />

        {/* Testimonials Review panel */}
        <ProductReviews product={enrichedProduct} />

        {/* Related Products Grid */}
        {related.length > 0 && (
          <div className="mt-5">
            <div className="d-flex align-items-center justify-content-between mb-4">
              <div>
                <h3 className="fs-3 fw-bold mb-1 text-dark" style={{ fontFamily: 'var(--velora-font-heading)' }}>
                  Related Products
                </h3>
                <p className="text-muted small mb-0">Explore other popular recommendations from our collection</p>
              </div>
              <Link to="/shop" className="btn btn-sm btn-outline-primary py-2 px-3 fw-semibold" style={{ borderRadius: 'var(--velora-radius-sm)' }}>
                View All Catalog
              </Link>
            </div>

            <div className="row g-4">
              {related.map((item) => (
                <div key={item.id} className="col-sm-6 col-md-4 col-lg-3 col-12">
                  <ProductCard product={item} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;

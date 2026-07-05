import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { products } from '../dummyData/dummyData';
import ProductCard from '../components/common/ProductCard';
import ProductSkeleton from '../components/shop/ProductSkeleton';
import ProductFilters from '../components/shop/ProductFilters';
import { FiFilter, FiInbox, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const ITEMS_PER_PAGE = 3; // Showcases pagination by splitting 6 mock products into 2 pages

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);

  // Sync state variables with URL Search Params
  const searchQuery = searchParams.get('search') || '';
  const selectedCategory = searchParams.get('category') || '';
  const maxPrice = Number(searchParams.get('price')) || 250;
  const sortBy = searchParams.get('sort') || 'featured';
  const currentPage = Number(searchParams.get('page')) || 1;

  // Helper to update search params in bulk
  const updateParams = (newParams) => {
    const nextParams = new URLSearchParams(searchParams);
    
    Object.entries(newParams).forEach(([key, value]) => {
      if (value === null || value === '' || (key === 'price' && value === 250) || (key === 'page' && value === 1) || (key === 'sort' && value === 'featured')) {
        nextParams.delete(key);
      } else {
        nextParams.set(key, value);
      }
    });

    // Reset page index on any filter update (except pagination changes)
    if (!newParams.hasOwnProperty('page')) {
      nextParams.delete('page');
    }

    setSearchParams(nextParams);
  };

  // Mock network latency for premium skeleton loaders
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 700); // 700ms loading effect

    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory, maxPrice, sortBy, currentPage]);

  // Filtering Logic
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === '' || 
      product.category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-').includes(selectedCategory.toLowerCase());
    const matchesPrice = product.price <= maxPrice;
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  // Sorting Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') {
      return a.price - b.price;
    }
    if (sortBy === 'price-desc') {
      return b.price - a.price;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0; // default featured sorting
  });

  // Pagination Logic
  const totalItems = sortedProducts.length;
  const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE) || 1;
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Setters linked directly to parameters updates
  const handleSearch = (val) => updateParams({ search: val });
  const handleCategory = (val) => updateParams({ category: val });
  const handlePrice = (val) => updateParams({ price: val });
  const handleSort = (val) => updateParams({ sort: val });
  const handlePageChange = (pageNum) => updateParams({ page: pageNum });
  
  const handleReset = () => {
    setSearchParams(new URLSearchParams());
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      {/* Breadcrumb / Title Bar */}
      <div className="bg-white border-bottom py-3 mb-4">
        <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 small">
              <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Catalog</li>
            </ol>
          </nav>
          <span className="text-muted small">
            Displaying {startIndex + 1}-{Math.min(startIndex + ITEMS_PER_PAGE, totalItems)} of {totalItems} items
          </span>
        </div>
      </div>

      <div className="container">
        <div className="row g-4">
          
          {/* 1. Desktop Filter Sidebar Column */}
          <div className="col-lg-3 d-none d-lg-block">
            <div className="bg-white border p-4 rounded-3 shadow-sm sticky-top" style={{ top: '100px', zIndex: 10 }}>
              <h3 className="fs-5 fw-bold mb-4 text-dark">Filters</h3>
              <ProductFilters
                searchQuery={searchQuery}
                setSearchQuery={handleSearch}
                selectedCategory={selectedCategory}
                setSelectedCategory={handleCategory}
                maxPrice={maxPrice}
                setMaxPrice={handlePrice}
                onReset={handleReset}
              />
            </div>
          </div>

          {/* 2. Products Catalog Column */}
          <div className="col-lg-9 col-12">
            
            {/* Top Sorting and Mobile filter Bar */}
            <div className="bg-white p-3 border rounded-3 mb-4 d-flex align-items-center justify-content-between gap-3 shadow-sm">
              {/* Mobile Filter Toggle */}
              <button 
                className="btn btn-outline-secondary d-lg-none d-inline-flex align-items-center gap-2 py-2 px-3"
                style={{ borderRadius: 'var(--velora-radius-md)' }}
                data-bs-toggle="offcanvas"
                data-bs-target="#filterOffcanvas"
                aria-controls="filterOffcanvas"
              >
                <FiFilter /> Filters
              </button>

              <div className="d-flex align-items-center gap-2 ms-auto">
                <span className="text-muted small d-none d-sm-inline">Sort by:</span>
                <select 
                  className="form-select border-gray-300 py-2 px-3"
                  style={{ borderRadius: 'var(--velora-radius-md)', width: '180px', fontSize: '0.9rem' }}
                  value={sortBy}
                  onChange={(e) => handleSort(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

            {/* Products Grid & Loading states */}
            {isLoading ? (
              <div className="row g-4">
                {[...Array(ITEMS_PER_PAGE)].map((_, idx) => (
                  <div key={idx} className="col-md-6 col-lg-4 col-12">
                    <ProductSkeleton />
                  </div>
                ))}
              </div>
            ) : paginatedProducts.length > 0 ? (
              <div className="row g-4">
                {paginatedProducts.map((product) => (
                  <div key={product.id} className="col-md-6 col-lg-4 col-12">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              /* Empty Search / Filters state */
              <div className="bg-white border rounded-3 p-5 text-center shadow-sm">
                <div className="text-primary mb-3">
                  <FiInbox size={48} className="opacity-50" />
                </div>
                <h3 className="fw-bold mb-2">No Matching Products</h3>
                <p className="text-secondary mb-4 mx-auto" style={{ maxWidth: '400px' }}>
                  We couldn't find any products matching your search query or filter settings. Please try clearing your filters.
                </p>
                <button onClick={handleReset} className="btn btn-velora">
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination Controls */}
            {!isLoading && totalPages > 1 && (
              <div className="d-flex justify-content-center mt-5">
                <nav aria-label="Page navigation">
                  <ul className="pagination pagination-md gap-1">
                    {/* Previous button */}
                    <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                      <button 
                        className="page-link border-0 text-dark bg-white shadow-sm rounded-circle d-flex align-items-center justify-content-center" 
                        style={{ width: '40px', height: '40px' }}
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        aria-label="Previous Page"
                      >
                        <FiChevronLeft size={18} />
                      </button>
                    </li>

                    {/* Numeric buttons */}
                    {[...Array(totalPages)].map((_, idx) => {
                      const pageNum = idx + 1;
                      return (
                        <li key={pageNum} className={`page-item ${currentPage === pageNum ? 'active' : ''}`}>
                          <button 
                            className={`page-link border-0 shadow-sm rounded-circle d-flex align-items-center justify-content-center ${
                              currentPage === pageNum 
                                ? 'bg-primary text-white' 
                                : 'bg-white text-dark hover:bg-light'
                            }`}
                            style={{ width: '40px', height: '40px', fontWeight: '600' }}
                            onClick={() => handlePageChange(pageNum)}
                          >
                            {pageNum}
                          </button>
                        </li>
                      );
                    })}

                    {/* Next button */}
                    <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                      <button 
                        className="page-link border-0 text-dark bg-white shadow-sm rounded-circle d-flex align-items-center justify-content-center" 
                        style={{ width: '40px', height: '40px' }}
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        aria-label="Next Page"
                      >
                        <FiChevronRight size={18} />
                      </button>
                    </li>
                  </ul>
                </nav>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* 3. Mobile Filter Offcanvas Container */}
      <div 
        className="offcanvas offcanvas-start d-lg-none" 
        tabIndex="-1" 
        id="filterOffcanvas" 
        aria-labelledby="filterOffcanvasLabel"
        style={{ width: '300px' }}
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title fw-bold text-dark" id="filterOffcanvasLabel">Filters</h5>
          <button 
            type="button" 
            className="btn-close text-reset shadow-none" 
            data-bs-dismiss="offcanvas" 
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ProductFilters
            searchQuery={searchQuery}
            setSearchQuery={handleSearch}
            selectedCategory={selectedCategory}
            setSelectedCategory={handleCategory}
            maxPrice={maxPrice}
            setMaxPrice={handlePrice}
            onReset={handleReset}
          />
        </div>
      </div>

    </div>
  );
};

export default Shop;

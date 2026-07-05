import React, { useState } from 'react';

const ProductTabs = ({ product }) => {
  const [activeTab, setActiveTab] = useState('description');

  // Fallback specifications if not provided on the product object
  const defaultSpecs = [
    { key: "Model", value: product.name.split(' ').slice(1).join(' ') || "VL-Classic" },
    { key: "Category", value: product.category },
    { key: "Dimensions", value: "8.5 x 6.2 x 3.1 inches" },
    { key: "Weight", value: "0.85 lbs (385 grams)" },
    { key: "Material", value: "Premium composite, leather appointments, metallic structural hinges" },
    { key: "Warranty", value: "2 Year Limited Domestic Warranty" },
    { key: "Box Contents", value: "Main device, USB-C charging cable, custom carrying storage case, user guide" }
  ];

  // Fallback features if not provided on the product object
  const defaultFeatures = [
    "Precision-engineered audio cavity delivering deep, punchy bass and crystalline treble.",
    "Integrated ergonomic cushioning and contoured structural headband for all-day listening comfort.",
    "Responsive, tactile hardware buttons for quick track control, volume adjustments, and smart call handling.",
    "Sustainable, environmentally responsible packaging and construction materials.",
    "Ultra-low latency connectivity ensuring zero audio delay during videos and mobile gaming."
  ];

  const specs = product.specifications || defaultSpecs;
  const features = product.features || defaultFeatures;

  return (
    <div className="bg-white border rounded-3 p-4 shadow-sm my-5">
      {/* Tabs Header */}
      <ul className="nav nav-tabs border-bottom mb-4 d-flex gap-2">
        <li className="nav-item">
          <button
            onClick={() => setActiveTab('description')}
            className={`nav-link border-0 fw-bold py-2.5 px-4 position-relative ${activeTab === 'description' ? 'text-primary active border-bottom border-primary' : 'text-muted'}`}
            style={{ 
              backgroundColor: 'transparent',
              fontSize: '0.95rem',
              borderBottom: activeTab === 'description' ? '3px solid var(--velora-primary) !important' : 'none'
            }}
          >
            Description
          </button>
        </li>
        <li className="nav-item">
          <button
            onClick={() => setActiveTab('specifications')}
            className={`nav-link border-0 fw-bold py-2.5 px-4 position-relative ${activeTab === 'specifications' ? 'text-primary active border-bottom border-primary' : 'text-muted'}`}
            style={{ 
              backgroundColor: 'transparent',
              fontSize: '0.95rem',
              borderBottom: activeTab === 'specifications' ? '3px solid var(--velora-primary) !important' : 'none'
            }}
          >
            Specifications
          </button>
        </li>
        <li className="nav-item">
          <button
            onClick={() => setActiveTab('features')}
            className={`nav-link border-0 fw-bold py-2.5 px-4 position-relative ${activeTab === 'features' ? 'text-primary active border-bottom border-primary' : 'text-muted'}`}
            style={{ 
              backgroundColor: 'transparent',
              fontSize: '0.95rem',
              borderBottom: activeTab === 'features' ? '3px solid var(--velora-primary) !important' : 'none'
            }}
          >
            Key Features
          </button>
        </li>
      </ul>

      {/* Tabs Body Content */}
      <div className="tab-content pt-2">
        {/* Description Tab */}
        {activeTab === 'description' && (
          <div className="fade show active">
            <h3 className="fs-5 fw-bold mb-3 text-dark">Product Overview</h3>
            <p className="text-secondary" style={{ lineHeight: '1.7', fontSize: '0.95rem' }}>
              {product.fullDescription || `${product.description} Engineered with care and precision, this product represents our commitment to design excellence. Whether for home use or active travel, its build guarantees reliable quality and a premium experience. Designed by Velora and manufactured to meet rigorous international standards.`}
            </p>
          </div>
        )}

        {/* Specifications Tab */}
        {activeTab === 'specifications' && (
          <div className="fade show active">
            <h3 className="fs-5 fw-bold mb-3 text-dark">Technical Details</h3>
            <div className="table-responsive">
              <table className="table table-striped table-hover mb-0 border" style={{ fontSize: '0.95rem' }}>
                <tbody>
                  {specs.map((item, idx) => (
                    <tr key={idx}>
                      <td className="fw-semibold text-dark w-25 border-end py-2 px-3 bg-light">{item.key}</td>
                      <td className="text-secondary py-2 px-3">{item.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Features Tab */}
        {activeTab === 'features' && (
          <div className="fade show active">
            <h3 className="fs-5 fw-bold mb-3 text-dark">Key Highlights</h3>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0" style={{ fontSize: '0.95rem' }}>
              {features.map((feature, idx) => (
                <li key={idx} className="d-flex align-items-start gap-3">
                  <span className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mt-1" style={{ width: '18px', height: '18px', minWidth: '18px', fontSize: '0.75rem', fontWeight: 'bold' }}>
                    ✓
                  </span>
                  <span className="text-secondary" style={{ lineHeight: '1.5' }}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductTabs;

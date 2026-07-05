import React from 'react';
import { FiTruck, FiShield, FiHeadphones, FiRotateCw } from 'react-icons/fi';

const WhyChooseUs = () => {
  const features = [
    {
      id: 1,
      icon: <FiTruck />,
      title: "Free Express Shipping",
      description: "Enjoy complimentary fast delivery on all domestic orders over $75. Tracked from dispatch to your doorstep.",
    },
    {
      id: 2,
      icon: <FiShield />,
      title: "100% Secure Checkout",
      description: "Your financial details are safeguarded with bank-grade 256-bit encryption. We accept major credit cards and digital wallets.",
    },
    {
      id: 3,
      icon: <FiHeadphones />,
      title: "24/7 Premium Support",
      description: "Dedicated assistance is just a click away. Our specialized service team resolves inquiries around the clock.",
    },
    {
      id: 4,
      icon: <FiRotateCw />,
      title: "Hassle-Free Returns",
      description: "Not quite right? Return any unused item within 30 days for an instant exchange or full refund, no questions asked.",
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="container">
        {/* Section Heading */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-6 text-center">
            <span className="text-primary fw-bold text-uppercase tracking-wider small">Our Core Values</span>
            <h2 className="display-6 fw-bold mt-2 mb-3">Why Choose Velora?</h2>
            <p className="text-secondary">
              We focus on premium standards, reliability, and smooth customer workflows, ensuring a premium experience.
            </p>
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="row g-4">
          {features.map((feature) => (
            <div key={feature.id} className="col-lg-3 col-md-6 col-12">
              <div className="velora-card why-choose-us-card p-4 d-flex flex-column align-items-center text-center h-100">
                <div className="feature-icon-wrapper mb-4">
                  {feature.icon}
                </div>
                <h3 className="fs-5 fw-bold mb-2 text-dark">{feature.title}</h3>
                <p className="text-secondary mb-0 small" style={{ lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

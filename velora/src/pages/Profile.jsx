import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { FiUser, FiShoppingBag, FiMapPin, FiEdit, FiCheck, FiCalendar } from 'react-icons/fi';

const Profile = () => {
  const { user, setUser, orders } = useApp();
  const [activeTab, setActiveTab] = useState('details');

  // Edit profile form state
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);
  const [avatar, setAvatar] = useState(user.avatar);

  const handleSave = (e) => {
    e.preventDefault();
    setUser({ name, email, phone, address, avatar });
    setIsEditing(false);
    alert("Profile details updated successfully!");
  };

  const handleCancel = () => {
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
    setAddress(user.address);
    setAvatar(user.avatar);
    setIsEditing(false);
  };

  return (
    <div className="bg-light min-vh-100 py-4">
      {/* Breadcrumb */}
      <div className="bg-white border-bottom py-3 mb-4">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 small">
              <li className="breadcrumb-item"><Link to="/" className="text-decoration-none">Home</Link></li>
              <li className="breadcrumb-item active" aria-current="page">Customer Profile</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container">
        <div className="row g-4">
          
          {/* Left Column: Sidebar card */}
          <div className="col-lg-4">
            <div className="card border rounded-3 p-4 shadow-sm bg-white text-center">
              <div className="position-relative d-inline-block mx-auto mb-3">
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="rounded-circle border border-3 border-light shadow-sm"
                  style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                />
              </div>
              <h3 className="fw-bold mb-1 text-dark">{user.name}</h3>
              <p className="text-secondary small mb-4">{user.email}</p>
              
              {/* Tab Navigation buttons */}
              <div className="d-flex flex-column gap-2 text-start">
                <button 
                  onClick={() => setActiveTab('details')}
                  className={`btn w-100 text-start d-flex align-items-center gap-3 py-2.5 px-3 border-0 ${activeTab === 'details' ? 'btn-primary' : 'btn-light bg-transparent text-secondary'}`}
                  style={{ borderRadius: 'var(--velora-radius-md)' }}
                >
                  <FiUser size={18} /> Profile Details
                </button>
                <button 
                  onClick={() => setActiveTab('orders')}
                  className={`btn w-100 text-start d-flex align-items-center gap-3 py-2.5 px-3 border-0 ${activeTab === 'orders' ? 'btn-primary' : 'btn-light bg-transparent text-secondary'}`}
                  style={{ borderRadius: 'var(--velora-radius-md)' }}
                >
                  <FiShoppingBag size={18} /> Order History
                  {orders.length > 0 && <span className="badge bg-secondary ms-auto small">{orders.length}</span>}
                </button>
                <button 
                  onClick={() => setActiveTab('address')}
                  className={`btn w-100 text-start d-flex align-items-center gap-3 py-2.5 px-3 border-0 ${activeTab === 'address' ? 'btn-primary' : 'btn-light bg-transparent text-secondary'}`}
                  style={{ borderRadius: 'var(--velora-radius-md)' }}
                >
                  <FiMapPin size={18} /> Saved Addresses
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Tab Contents */}
          <div className="col-lg-8">
            <div className="card border rounded-3 p-4 p-md-5 shadow-sm bg-white min-vh-50">
              
              {/* 1. Tab: Details */}
              {activeTab === 'details' && (
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="fs-4 fw-bold mb-0 text-dark">Profile Details</h2>
                    {!isEditing && (
                      <button 
                        onClick={() => setIsEditing(true)}
                        className="btn btn-outline-secondary btn-sm py-2 px-3 d-flex align-items-center gap-2"
                        style={{ borderRadius: 'var(--velora-radius-sm)' }}
                      >
                        <FiEdit size={14} /> Edit Profile
                      </button>
                    )}
                  </div>

                  {isEditing ? (
                    <form onSubmit={handleSave} className="d-flex flex-column gap-3">
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label className="form-label small fw-semibold text-secondary">Full Name</label>
                          <input 
                            type="text" 
                            className="form-control form-control-velora" 
                            value={name} 
                            onChange={(e) => setName(e.target.value)} 
                            required
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label small fw-semibold text-secondary">Email Address</label>
                          <input 
                            type="email" 
                            className="form-control form-control-velora" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label small fw-semibold text-secondary">Phone Number</label>
                          <input 
                            type="text" 
                            className="form-control form-control-velora" 
                            value={phone} 
                            onChange={(e) => setPhone(e.target.value)} 
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label small fw-semibold text-secondary">Avatar URL</label>
                          <input 
                            type="url" 
                            className="form-control form-control-velora" 
                            value={avatar} 
                            onChange={(e) => setAvatar(e.target.value)} 
                          />
                        </div>
                        <div className="col-12">
                          <label className="form-label small fw-semibold text-secondary">Shipping Address</label>
                          <textarea 
                            rows={3}
                            className="form-control form-control-velora" 
                            value={address} 
                            onChange={(e) => setAddress(e.target.value)} 
                          />
                        </div>
                      </div>

                      <div className="d-flex gap-2 justify-content-end mt-3">
                        <button type="button" onClick={handleCancel} className="btn btn-outline-secondary px-4 py-2">
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-velora px-4 py-2 d-flex align-items-center gap-2">
                          <FiCheck /> Save Changes
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="d-flex flex-column gap-3" style={{ fontSize: '0.95rem' }}>
                      <div className="row py-2 border-bottom">
                        <div className="col-4 text-secondary fw-semibold">Full Name:</div>
                        <div className="col-8 text-dark">{user.name}</div>
                      </div>
                      <div className="row py-2 border-bottom">
                        <div className="col-4 text-secondary fw-semibold">Email Address:</div>
                        <div className="col-8 text-dark">{user.email}</div>
                      </div>
                      <div className="row py-2 border-bottom">
                        <div className="col-4 text-secondary fw-semibold">Phone Number:</div>
                        <div className="col-8 text-dark">{user.phone || 'Not provided'}</div>
                      </div>
                      <div className="row py-2 border-bottom">
                        <div className="col-4 text-secondary fw-semibold">Joined Date:</div>
                        <div className="col-8 text-dark">July 3, 2026 (Demo User)</div>
                      </div>
                      <div className="row py-2">
                        <div className="col-4 text-secondary fw-semibold">Default Address:</div>
                        <div className="col-8 text-dark">{user.address || 'Not provided'}</div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 2. Tab: Orders */}
              {activeTab === 'orders' && (
                <div>
                  <h2 className="fs-4 fw-bold mb-4 text-dark">Order History</h2>
                  {orders.length > 0 ? (
                    <div className="d-flex flex-column gap-4">
                      {orders.map((order) => (
                        <div key={order.id} className="card border rounded-3 overflow-hidden shadow-sm bg-white">
                          {/* Order Header bar */}
                          <div className="bg-light border-bottom p-3 d-flex flex-wrap justify-content-between align-items-center gap-2" style={{ fontSize: '0.85rem' }}>
                            <div className="d-flex align-items-center gap-3">
                              <div>
                                <span className="text-secondary">Order ID: </span>
                                <strong className="text-dark">{order.id}</strong>
                              </div>
                              <span className="text-muted opacity-50">|</span>
                              <div className="d-flex align-items-center gap-1 text-secondary">
                                <FiCalendar /> {order.date}
                              </div>
                            </div>
                            <div className="d-flex align-items-center gap-2">
                              <span className="badge bg-success-subtle text-success border border-success-subtle rounded-pill py-1.5 px-3">
                                {order.status}
                              </span>
                              <strong className="fs-6 text-primary">${order.totals.grandTotal.toFixed(2)}</strong>
                            </div>
                          </div>

                          {/* Order items */}
                          <div className="p-3">
                            <div className="d-flex flex-column gap-3">
                              {order.items.map((item) => (
                                <div key={item.id} className="d-flex align-items-center gap-3">
                                  <div className="overflow-hidden rounded border bg-light" style={{ width: '60px', height: '60px' }}>
                                    <img src={item.image} alt={item.name} className="w-100 h-100 object-fit-cover" />
                                  </div>
                                  <div className="flex-grow-1 min-width-0">
                                    <h5 className="fs-6 mb-0 text-truncate text-dark">{item.name}</h5>
                                    <span className="text-muted small">Qty: {item.quantity} × ${item.price.toFixed(2)}</span>
                                  </div>
                                  <div className="text-dark fw-bold small">
                                    ${(item.price * item.quantity).toFixed(2)}
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Summary Totals Breakdown */}
                            <div className="mt-3 pt-3 border-top d-flex justify-content-end" style={{ fontSize: '0.8rem' }}>
                              <div className="d-flex flex-column gap-1 text-secondary text-end" style={{ width: '220px' }}>
                                <div className="d-flex justify-content-between">
                                  <span>Subtotal:</span>
                                  <span className="text-dark fw-semibold">${order.totals.subtotal.toFixed(2)}</span>
                                </div>
                                {order.totals.discount > 0 && (
                                  <div className="d-flex justify-content-between text-success">
                                    <span>Discount:</span>
                                    <span className="fw-semibold">-${order.totals.discount.toFixed(2)}</span>
                                  </div>
                                )}
                                <div className="d-flex justify-content-between">
                                  <span>Shipping:</span>
                                  <span className="text-dark fw-semibold">
                                    {order.totals.shipping === 0 ? 'FREE' : `$${order.totals.shipping.toFixed(2)}`}
                                  </span>
                                </div>
                                <div className="d-flex justify-content-between">
                                  <span>Tax:</span>
                                  <span className="text-dark fw-semibold">${order.totals.tax.toFixed(2)}</span>
                                </div>
                                <div className="d-flex justify-content-between pt-1 border-top fw-bold text-dark fs-6">
                                  <span>Total:</span>
                                  <span className="text-primary">${order.totals.grandTotal.toFixed(2)}</span>
                                </div>
                              </div>
                            </div>

                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-5 text-secondary">
                      <FiShoppingBag size={40} className="opacity-30 mb-2" />
                      <p>You haven't placed any orders yet.</p>
                      <Link to="/shop" className="btn btn-sm btn-velora mt-2 py-2 px-3">
                        Shop Products
                      </Link>
                    </div>
                  )}
                </div>
              )}

              {/* 3. Tab: Address */}
              {activeTab === 'address' && (
                <div>
                  <h2 className="fs-4 fw-bold mb-4 text-dark">Saved Addresses</h2>
                  <div className="card border rounded-3 p-4 shadow-sm bg-white position-relative hover-lift mb-3">
                    <span className="badge bg-primary rounded-pill mb-2 px-3 py-1.5 align-self-start" style={{ fontSize: '0.7rem' }}>Default Shipping</span>
                    <h4 className="fs-6 fw-bold mb-2 text-dark">{user.name}</h4>
                    <p className="text-secondary small mb-2">{user.address}</p>
                    <p className="text-secondary small mb-3">Phone: {user.phone}</p>
                    <button 
                      onClick={() => {
                        setActiveTab('details');
                        setIsEditing(true);
                      }}
                      className="btn btn-light btn-sm text-muted py-2 px-3 d-inline-flex align-items-center gap-2 border-gray-300"
                    >
                      <FiEdit size={14} /> Edit Address
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;

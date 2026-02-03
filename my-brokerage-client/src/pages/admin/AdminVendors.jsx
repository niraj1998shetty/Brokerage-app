import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { Plus, X } from 'lucide-react';
import './AdminVendors.css';

export default function AdminVendors() {
  const { vendors, addVendor } = useData();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    area: '',
    state: '',
    platformName: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (
      !formData.name ||
      !formData.mobile ||
      !formData.area ||
      !formData.state ||
      !formData.platformName
    ) {
      alert('Please fill all fields');
      return;
    }

    try {
      await addVendor(formData);
      alert('Vendor created successfully!');
      setFormData({
        name: '',
        mobile: '',
        area: '',
        state: '',
        platformName: '',
      });
      setShowModal(false);
    } catch (err) {
      console.error('Error creating vendor:', err);
      alert('Failed to create vendor. Please try again.');
    }
  };

  return (
    <div className="admin-vendors">
      <div className="page-header">
        <h1>Vendors Management</h1>
        <p className="subtitle">Manage all your vendor partners</p>
      </div>

      {/* Add Vendor Button */}
      <div className="action-bar">
        <button className="btn-primary btn-add" onClick={() => setShowModal(true)}>
          <Plus size={20} />
          Add Vendor
        </button>
      </div>

      {/* Vendors Table */}
      <div className="table-card">
        <div className="table-wrapper">
          <table className="vendors-table">
            <thead>
              <tr>
                <th>Vendor Name</th>
                <th>Mobile</th>
                <th>Area</th>
                <th>State</th>
                <th>Platform</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor) => (
                <tr key={vendor.id}>
                  <td className="vendor-name">{vendor.name}</td>
                  <td>{vendor.mobile}</td>
                  <td>{vendor.area}</td>
                  <td>{vendor.state}</td>
                  <td>
                    <span className="platform-badge">{vendor.platformName}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {vendors.length === 0 && (
          <div className="empty-state">
            <p>No vendors added yet. Click "Add Vendor" to get started.</p>
          </div>
        )}
      </div>

      {/* Add Vendor Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add New Vendor</h2>
              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="vendor-form">
              <div className="form-group">
                <label htmlFor="name">Vendor Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter vendor name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="mobile">Mobile Number *</label>
                <input
                  type="text"
                  id="mobile"
                  name="mobile"
                  placeholder="Enter 10-digit mobile"
                  value={formData.mobile}
                  onChange={(e) => {
                    const numericValue = e.target.value.replace(/\D/g, '').slice(0, 10);
                    setFormData((prev) => ({
                      ...prev,
                      mobile: numericValue,
                    }));
                  }}
                  maxLength="10"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="area">Area *</label>
                <input
                  type="text"
                  id="area"
                  name="area"
                  placeholder="Enter area/city"
                  value={formData.area}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="state">State *</label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  placeholder="Enter state"
                  value={formData.state}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="platformName">Platform Name *</label>
                <input
                  type="text"
                  id="platformName"
                  name="platformName"
                  placeholder="e.g., WhatsApp Business, Facebook, Instagram"
                  value={formData.platformName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Vendor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

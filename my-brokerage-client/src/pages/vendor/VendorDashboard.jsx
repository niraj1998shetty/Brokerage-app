import React, { useState, useMemo } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useData } from '../../hooks/useData';
import { Plus } from 'lucide-react';
import { X } from 'lucide-react';
import './VendorDashboard.css';

export default function VendorDashboard() {
  const { user } = useAuth();
  const { addCustomer, updateCustomerStatus, getVendorCustomers } = useData();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    area: '',
    type: 'furniture',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get vendor's customers only
  const vendorCustomers = useMemo(() => {
    return getVendorCustomers(user?.vendorId);
  }, [user?.vendorId, getVendorCustomers]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'mobile') {
      // Only allow digits and limit to 10
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({
        ...prev,
        [name]: digitsOnly,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.mobile || !formData.area) {
      alert('Please fill all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      await addCustomer({
        name: formData.name,
        mobile: formData.mobile,
        area: formData.area,
        type: formData.type,
      });

      setFormData({
        name: '',
        mobile: '',
        area: '',
        type: 'furniture',
      });
      setShowModal(false);
      alert('Customer added successfully');
    } catch (err) {
      console.error('Error adding customer:', err);
      alert('Failed to add customer');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (customerId, newStatus) => {
    const allowedVendorStatuses = ['New', 'In Progress', 'Booked'];
    if (!allowedVendorStatuses.includes(newStatus)) {
      alert('You can only change status to: New, In Progress, or Booked');
      return;
    }

    try {
      await updateCustomerStatus(customerId, newStatus);
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status');
    }
  };

  return (
    <div className="vendor-dashboard">
      <div className="dashboard-header">
        <div>
          <h1>My Customers</h1>
          <p className="subtitle">Manage your customer requests</p>
        </div>
      </div>

      {/* Add Customer Button */}
      <div className="action-bar">
        <button className="btn-primary btn-add" onClick={() => setShowModal(true)}>
          <Plus size={20} />
          Add Customer
        </button>
      </div>

      {/* Customers Table */}
      <div className="table-card">
        <div className="table-wrapper">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Mobile</th>
                <th>Area</th>
                <th>Request Type</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {vendorCustomers.length > 0 ? (
                vendorCustomers.map((customer) => (
                  <tr key={customer._id}>
                    <td className="name-cell">{customer.name}</td>
                    <td>{customer.mobile}</td>
                    <td>{customer.area}</td>
                    <td>
                      <span className={`badge badge-${customer.type}`}>
                        {customer.type === 'furniture' ? 'Furniture' : 'Room'}
                      </span>
                    </td>
                    <td>
                      <select
                        value={customer.status}
                        onChange={(e) =>
                          handleStatusChange(customer._id, e.target.value)
                        }
                        className={`status-select status-${customer.status
                          .toLowerCase()
                          .replace(/\s+/g, '-')}`}
                      >
                        <option value="New">New</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Booked">Booked</option>
                        <option value="Completed" disabled>
                          Completed (Admin only)
                        </option>
                        <option value="Cancelled" disabled>
                          Cancelled (Admin only)
                        </option>
                      </select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="empty-row">
                    No customers yet. Click "Add Customer" to get started.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Customer Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add New Customer</h2>
              <button
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="customer-form">
              <div className="form-group">
                <label htmlFor="name">Customer Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter customer name"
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
                  onChange={handleInputChange}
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
                <label htmlFor="type">Type of Request *</label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  required
                >
                  <option value="furniture">Furniture</option>
                  <option value="room">Room</option>
                </select>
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
                  Save Customer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

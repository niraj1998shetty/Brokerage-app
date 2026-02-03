import React from 'react';
import { useData } from '../../hooks/useData';
import { Users, TrendingUp, CheckCircle, AlertCircle } from 'lucide-react';
import './AdminDashboard.css';

export default function AdminDashboard() {
  const { customers, loading } = useData();

  // Calculate statistics from real data
  const totalCustomers = customers.length;
  const inProgressCount = customers.filter((c) => c.status === 'In Progress').length;
  const completedCount = customers.filter((c) => c.status === 'Completed').length;
  const cancelledCount = customers.filter((c) => c.status === 'Cancelled').length;

  const handleStatusChange = async (customerId, newStatus) => {
    try {
      await updateCustomerStatus(customerId, newStatus);
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status');
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="subtitle">Welcome back! Here's an overview of your business</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e6f0ff' }}>
            <Users color="#0066cc" size={28} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Customers</p>
            <h3 className="stat-value">{totalCustomers}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fef3c7' }}>
            <TrendingUp color="#f59e0b" size={28} />
          </div>
          <div className="stat-content">
            <p className="stat-label">In-Progress</p>
            <h3 className="stat-value">{inProgressCount}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#d1fae5' }}>
            <CheckCircle color="#10b981" size={28} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Completed</p>
            <h3 className="stat-value">{completedCount}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fee2e2' }}>
            <AlertCircle color="#ef4444" size={28} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Cancelled</p>
            <h3 className="stat-value">{cancelledCount}</h3>
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="table-section">
        <div className="section-header">
          <h2>Customers</h2>
          <p className="section-subtitle">All customer requests across vendors</p>
        </div>

        <div className="table-wrapper">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>Mobile</th>
                <th>Area</th>
                <th>Request Type</th>
                <th>Vendor Name</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                    Loading...
                  </td>
                </tr>
              ) : customers.length > 0 ? (
                customers.map((customer) => (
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
                      <div className="vendor-info">
                        <div className="vendor-name">{customer.vendorName}</div>
                        <div className="vendor-mobile">{customer.vendorMobile}</div>
                      </div>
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
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                    No customers found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

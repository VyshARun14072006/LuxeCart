
import React from 'react'

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div>
          <p className="hero-eyebrow">LUXECART MANAGEMENT</p>
          <h1>Admin Dashboard</h1>
          <p>Welcome back! Manage your LuxeCart store.</p>
        </div>
      </div>

      <div className="admin-stats">
        <div className="admin-stat-card">
          <h3>Total Products</h3>
          <p>Manage your product collection</p>
          <span>View Products</span>
        </div>

        <div className="admin-stat-card">
          <h3>Total Orders</h3>
          <p>Track customer purchases</p>
          <span>View Orders</span>
        </div>

        <div className="admin-stat-card">
          <h3>Total Customers</h3>
          <p>Manage your customers</p>
          <span>View Customers</span>
        </div>

        <div className="admin-stat-card">
          <h3>Store Overview</h3>
          <p>Monitor your store activity</p>
          <span>View Overview</span>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard

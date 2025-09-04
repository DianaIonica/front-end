import React from 'react';
import './AdminDashboardPage.css';

export default function AdminDashboardPage() {
  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <div className="grid">
        <div className="card">Total Sales: $1200</div>
        <div className="card">Products: 50</div>
        <div className="card">Users: 120</div>
      </div>
    </div>
  );
}

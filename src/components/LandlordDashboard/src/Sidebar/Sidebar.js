// src/components/Sidebar.js
import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => (
  <div className="sidebar">
    <Link to="/">Tenant Records</Link>
    <Link to="/properties">Property Management</Link>
    <Link to="/maintenance">Maintenance Requests</Link>
    <Link to="/pending-transactions">Pending Transactions</Link>
    <Link to="/analytics">Analytics</Link>
  </div>
);

export default Sidebar;

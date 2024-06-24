
// src/components/Sidebar.js
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.scss'; // Import your SCSS file for styling

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="sidebar">
      <Link to="/profile" className={location.pathname === '/profile' ? 'active' : ''}>
        Profile
      </Link>
      <Link to="/properties" className={location.pathname === '/properties' ? 'active' : ''}>
        Properties
      </Link>
      <Link to="/pay-rent" className={location.pathname === '/pay-rent' ? 'active' : ''}>
        Pay Rent
      </Link>
      <Link
        to="/maintenance"
        className={location.pathname === '/maintenance' ? 'active' : ''}
      >
        Maintenance Requests
      </Link>
      <Link to="/invoices" className={location.pathname === '/invoices' ? 'active' : ''}>
        Invoices
      </Link>
      <Link
        to="/lease-agreement"
        className={location.pathname === '/lease-agreement' ? 'active' : ''}
      >
        Lease Agreement
      </Link>
      <Link to="/contacts" className={location.pathname === '/contacts' ? 'active' : ''}>
        Contacts
      </Link>
    </div>
  );
};

export default Sidebar;

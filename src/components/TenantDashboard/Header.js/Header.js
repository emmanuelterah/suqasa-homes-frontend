// src/components/Header.js
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell } from '@fortawesome/free-solid-svg-icons'; // Import the Font Awesome icon
import './Header.scss'; // Import your SCSS file for styling

const Header = ({ tenantName }) => (
  <div className="header">
    <h1>{tenantName}'s Dashboard</h1>
    <div className="header-right">
      <div className="notification-icon">
        <FontAwesomeIcon icon={faBell} />
      </div>
    </div>
  </div>
);

export default Header;

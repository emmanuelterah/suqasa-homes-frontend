// src/index.js
import React from 'react';
import ReactDOM from 'react-dom';
import './index.css'; // Add some basic styling
import LandlordDashboard from './src/LandlordDashboard/LandlordDashboard';
import "./src/LandlordDashboard/landlordDashboard.css";
ReactDOM.render(
  <React.StrictMode>
    <LandlordDashboard />
  </React.StrictMode>,
  document.getElementById('root')
);

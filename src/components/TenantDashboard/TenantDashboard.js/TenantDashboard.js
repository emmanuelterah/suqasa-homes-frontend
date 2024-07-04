
// src/TenantDashboard.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Sidebar from '../Sidebar/Sidebar';
import Header from '../Header/Header';
import Profile from '../Profile/Profile';
import Properties from '../Properties/Properties';
import PayRent from '../PayRent/PayRent';
import Maintenance from '../Maintenance/Maintenance';
import Invoice from '../Invoice /Invoice';
import LeaseAgreement from '../LeaseAgreement/LeaseAgreement';
import Contacts from '../Contacts/Contacts';
const TenantDashboard = () => (
  <Router>
    <div className="app">
      <Header />
      <Sidebar />
      <div className="main-content">
        <Routes>
          <Route exact path="/" element={<Profile/>} />
          <Route path="/properties" element={<Properties/>} />
          <Route path="/pay-rent" element={<PayRent/>} />
          <Route path="/maintenance" element={<Maintenance/>} />
          <Route path="/invoice" element={<Invoice/>} />
          <Route path="/lease-agreement" element={<LeaseAgreement/>} />
          <Route path="/contacts" element={<Contacts/>} />
        </Routes>
      </div>
    </div>
  </Router>
);

export default TenantDashboard
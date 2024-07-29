
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Sidebar from '../Sidebar/Sidebar';
import Header from '../Header/Header';
import Profile from '../Profile/Profile';
import Properties from '../Properties/Properties';
import PayRent from '../PayRent/PayRent';
import Maintenance from '../Maintenance/Maintenance.js';
// import Maintenance from '../Maintenance/Maintenance.js';
import Invoice from '../Invoice /Invoice';
// import LeaseAgreement from '../components/TenantDashboard/LeaseAgreement/LeaseAgreement.js';
import LeaseAgreement from '../LeaseAgreement/LeaseAgreement.js';
import Contacts from '../Contacts/Contacts';

const TenantDashboard = () => (
  <div className="app">
    <Header />
    <Sidebar />
    <div className="main-content">
      <Routes>
        <Route exact path="/" element={<Profile />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/pay-rent" element={<PayRent />} />

        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/invoice" element={<Invoice />} />
        <Route path="/lease-agreement" element={<LeaseAgreement />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
    </div>
  </div>
);

export default TenantDashboard;

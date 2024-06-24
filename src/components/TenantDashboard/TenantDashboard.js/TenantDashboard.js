
// src/TenantDashboard.js
import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Profile from './components/Profile';
import Properties from './components/Properties';
import PayRent from './components/PayRent';
import Maintenance from './components/Maintenance';
import Invoice from './components/Invoice';
import LeaseAgreement from './components/LeaseAgreement';
import Contacts from './components/Contacts';

const TenantDashboard = () => (
  <Router>
    <div className="app">
      <Header />
      <Sidebar />
      <div className="main-content">
        <Switch>
          <Route exact path="/" component={Profile} />
          <Route path="/properties" component={Properties} />
          <Route path="/pay-rent" component={PayRent} />
          <Route path="/maintenance" component={Maintenance} />
          <Route path="/invoice" component={Invoice} />
          <Route path="/lease-agreement" component={LeaseAgreement} />
          <Route path="/contacts" component={Contacts} />
        </Switch>
      </div>
    </div>
  </Router>
);

export default TenantDashboard
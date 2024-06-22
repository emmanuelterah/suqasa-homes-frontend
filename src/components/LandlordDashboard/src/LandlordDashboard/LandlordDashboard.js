// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TenantRecords from './components/TenantRecords';
import PropertyManagement from './components/PropertyManagement';
import MaintenanceRequests from './components/MaintenanceRequests';
import PendingTransactions from './components/PendingTransactions';
import Analytics from './components/Analytics';

const LandlordDashboard = () => (
  <Router>
    <div className="app">
      <Header />
      <Sidebar />
      <div className="main-content">
        <Switch>
          <Route exact path="/" component={TenantRecords} />
          <Route path="/properties" component={PropertyManagement} />
          <Route path="/maintenance" component={MaintenanceRequests} />
          <Route path="/pending-transactions" component={PendingTransactions} />
          <Route path="/analytics" component={Analytics} />
        </Switch>
      </div>
    </div>
  </Router>
);

export default LandlordDashboard;


import React from 'react'; 
import {Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Properties from './components/Properties';
import Contacts from './components/Contacts';
import Signup from './components/Signup';
import Login from './components/Login';
import Footer from './components/Footer';
import './App.css';
import TenantDashboard from './components/TenantDashboard/TenantDashboard.js/TenantDashboard';
import Maintenance from './components/TenantDashboard/Maintenance/Maintenance';
import Invoice from './components/TenantDashboard/Invoice /Invoice';
import LeaseAgreement from './components/TenantDashboard/LeaseAgreement/LeaseAgreement';
import Profile from './components/TenantDashboard/Profile/Profile';
import PayRent from './components/TenantDashboard/PayRent/PayRent';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/contact" element={<Contacts />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/tenantdashboard" element={<TenantDashboard/>} />

        <Route exact path="/" element={<Profile />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/pay-rent" element={<PayRent />} />

        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/invoice" element={<Invoice />} />
        <Route path="/lease-agreement" element={<LeaseAgreement />} />
        <Route path="/contacts" element={<Contacts />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;

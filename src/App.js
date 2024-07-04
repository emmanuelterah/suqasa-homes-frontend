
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
import Recommendation from './components/Recommendation';
import Offer from './components/Offer';
import TenantDashboard from './components/TenantDashboard/TenantDashboard.js/TenantDashboard';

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
      </Routes>
      <Footer />
    </div>
  );
}

export default App;

import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import contact from "../Assets/login.jpg"


function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/login', formData);
      setMessage(response.data.Message);
      // Redirect or perform any other actions after successful login
    } catch (error) {
      setMessage(error.response.data.Error || 'An error occurred');
    }
  };

  return (
    <>
      <Hero 
      cName="hero-contact"
      heroImg={contact}
      title="Login"
      btnClass="hide"
      />
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <form onSubmit={handleLogin} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px', backgroundColor: '#f9f9f9', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)', maxWidth: '400px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Login</h2>
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', fontSize: '16px', borderRadius: '3px', border: '1px solid #ccc' }} required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', fontSize: '16px', borderRadius: '3px', border: '1px solid #ccc' }} required />
          <button type="submit" style={{ backgroundColor: '#007bff', color: '#fff', border: 'none', cursor: 'pointer' }}>Login</button>
          <p style={{ textAlign: 'center', marginTop: '10px' }}>Don't have an account? <Link to="/signup" style={{ color: '#007bff' }}>Signup</Link></p>
        </form>
      </div>
    </>
  );
}

export default Login;

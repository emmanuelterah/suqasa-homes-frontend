import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Hero from './Hero';
import signup from "../Assets/sign-up.jpg"


function Signup() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    user_role: '',
    contact: '',
    otp: ''
  });

  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {   
      const response = await axios.post('http://127.0.0.1:5000/register', formData);
      setMessage(response.data.Message);
      setStep(2);
    } catch (error) {
      setMessage(error.response.data.Error || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://127.0.0.1:5000/verify-otp', { otp: formData.otp });
      setMessage(response.data.Message);
      setStep(3);
    } catch (error) {
      setMessage(error.response.data.Error || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Hero 
      cName="hero-contact"
      heroImg={signup}
      title="Sign-Up"
      btnClass="hide"
      />
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      {step === 1 && (
        <form onSubmit={handleSignup} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px', backgroundColor: '#f9f9f9', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)', maxWidth: '400px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Signup</h2>
          <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', fontSize: '16px', borderRadius: '3px', border: '1px solid #ccc' }} required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', fontSize: '16px', borderRadius: '3px', border: '1px solid #ccc' }} required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', fontSize: '16px', borderRadius: '3px', border: '1px solid #ccc' }} required />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', fontSize: '16px', borderRadius: '3px', border: '1px solid #ccc' }} required />
          <select name="user_role" value={formData.user_role} onChange={handleChange} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', fontSize: '16px', borderRadius: '3px', border: '1px solid #ccc' }} required>
            <option value="">Select Role</option>
            <option value="tenant">tenant</option>
            <option value="landlord">landlord</option>
          </select>
          <input type="text" name="contact" placeholder="Contact Number" value={formData.contact} onChange={handleChange} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', fontSize: '16px', borderRadius: '3px', border: '1px solid #ccc' }} required />
          <button type="submit" style={{ backgroundColor: '#2196F3', color: '#fff', border: 'none', cursor: 'pointer', padding: '10px 15px' }}>
            {loading ? 'Loading...' : 'Signup'}
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleVerifyOTP} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '5px', backgroundColor: '#f9f9f9', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)', maxWidth: '400px' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Verify OTP</h2>
          <input type="text" name="otp" placeholder="Enter OTP" value={formData.otp} onChange={handleChange} style={{ display: 'block', width: '100%', marginBottom: '10px', padding: '10px', fontSize: '16px', borderRadius: '3px', border: '1px solid #ccc' }} required />
          <button type="submit" style={{ backgroundColor: '#007bff', color: '#fff', border: 'none', cursor: 'pointer', padding: '10px 15px' }}>
            {loading ? 'Verifying...' : 'Verify'}
          </button>
          <p style={{ textAlign: 'center', marginBottom: '0' }}>Already have an account? <Link to="/login" style={{ color: '#007bff' }}>Login</Link></p>
        </form>
      )}

      {step === 3 && <h2>{message}</h2>}

      {message && <p style={{ textAlign: 'center', marginTop: '20px', color: 'red' }}>{message}</p>}
    </div>
    </>
  );
}

export default Signup;



// const handleSignup = async (e) => {
//   e.preventDefault();
//   setLoading(true);
//   try {   
//     const response = await axios.post('http://127.0.0.1:5000/register', formData);
//     if (response && response.data) {
//       setMessage(response.data.Message);
//       setStep(2); // Move to OTP verification step
//     } else {
//       setMessage('Unexpected error occurred. Please try again.');
//     }
//   } catch (error) {
//     setMessage(error.response && error.response.data ? error.response.data.Error : 'An error occurred');
//   } finally {
//     setLoading(false);
//   }
// };

// const handleVerifyOTP = async (e) => {
//   e.preventDefault();
//   setLoading(true);
//   try {
//     const response = await axios.post('http://127.0.0.1:5000/verify-otp', { otp: formData.otp });
//     if (response && response.data) {
//       setMessage(response.data.Message);
//       setStep(3); // Registration completed
//     } else {
//       setMessage('Unexpected error occurred. Please try again.');
//     }
//   } catch (error) {
//     setMessage(error.response && error.response.data ? error.response.data.Error : 'An error occurred');
//   } finally {
//     setLoading(false);
//   }
// };


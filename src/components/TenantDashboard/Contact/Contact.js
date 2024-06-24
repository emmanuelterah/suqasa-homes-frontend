
// src/components/Contacts.js
import React, { useState, useEffect } from 'react';
import { fetchLandlordContact, submitContactForm } from '../api';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAddressBook } from '@fortawesome/free-solid-svg-icons'; // Import the Font Awesome icon
import './Contacts.scss'; // Import your SCSS file for styling

const Contacts = () => {
  const [landlordContact, setLandlordContact] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    const getLandlordContact = async () => {
      try {
        const response = await fetchLandlordContact(); // Replace with your API call to fetch landlord's contact
        setLandlordContact(response.data); // Assuming response.data contains the landlord's contact info
      } catch (error) {
        console.error('Error fetching landlord contact:', error);
      }
    };

    getLandlordContact();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactForm({ ...contactForm, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitContactForm(contactForm); // Replace with your API call to submit contact form
      alert('Contact form submitted successfully');
      setContactForm({ name: '', email: '', message: '' }); // Reset form fields after submission
    } catch (error) {
      alert('Error submitting contact form');
      console.error('Error:', error);
    }
  };

  return (
    <div className="contacts">
      <div className="contacts-header">
        <h2><FontAwesomeIcon icon={faAddressBook} className="contacts-icon" /> Contacts</h2>
      </div>
      <div className="landlord-contact">
        <h3>Landlord's Contact</h3>
        <p><strong>Name:</strong> {landlordContact.name}</p>
        <p><strong>Email:</strong> {landlordContact.email}</p>
        <p><strong>Phone:</strong> {landlordContact.phone}</p>
      </div>
      <div className="contact-form">
        <h3>Contact Form</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={contactForm.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              value={contactForm.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="message">Message:</label>
            <textarea
              id="message"
              name="message"
              value={contactForm.message}
              onChange={handleChange}
              rows="4"
              required
            ></textarea>
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Contacts;

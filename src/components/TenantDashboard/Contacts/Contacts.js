
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAddressBook } from '@fortawesome/free-solid-svg-icons'; 
import './Contacts.scss'; 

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
        const response = await fetch('http://127.0.0.1:5555/landlordContact'); // Update URL if necessary
        const data = await response.json();
        setLandlordContact(data);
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
      const response = await fetch('http://127.0.0.1:5555/contactForm', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(contactForm)
      });
      if (response.ok) {
        alert('Contact form submitted successfully');
        setContactForm({ name: '', email: '', message: '' });
      } else {
        alert('Error submitting contact form');
      }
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

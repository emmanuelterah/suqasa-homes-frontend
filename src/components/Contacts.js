
import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import GoogleIcon from '@mui/icons-material/Google';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationPin, faPhone } from '@fortawesome/free-solid-svg-icons';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Contacts.css';
import Hero from './Hero';
import contact from "../Assets/wen-contact.jpg"

const Contacts = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_biq3s1e',
      'template_ubcb0uq',
      form.current,
      'GWDaklpvTYok3IKTe'
    )
      .then(
        (result) => {
          console.log(result.text);
          console.log('message sent');
          toast.success('Message sent successfully!');
        },
        (error) => {
          console.log(error.text);
          toast.error('Failed to send message. Please try again.');
        }
      );
  };

  return (
    <>
    <Hero 
       cName="hero-contact"
       heroImg={contact}
       title="Contact"
       btnClass="hide"
      />
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-left">
          <div className='contact-left-first'>
            <h1>Get in Touch With Us</h1>
            <p>
              Reach out to Suqasa, your trusted partner in real estate! Whether you're looking to buy, sell, or invest, our expert team is here to guide you every step of the way. Join us today and let us help you find your dream home or perfect investment opportunity.
            </p>
          </div>
          <div className="contact-info">
            <div className='contact-info-part'>
                <p>
                  <FontAwesomeIcon icon={faLocationPin} className="icon" />
                  Find us at the office
                </p>
                <p className="address"></p>
                <p className="address">234 Ngong Road</p>
                <p className="address">Nairobi,Kenya</p>
            </div>

            <div className='contact-info-part'>
                <p>
                  <FontAwesomeIcon icon={faPhone} className="icon" />
                  Give us a Call
                </p>
                <p className="phone">Suqasa Home</p>
                <p className="phone">+444 565 6654</p>
                <p className="phone">suqasaproperties@gmail.com</p>
                <p className="phone">Mon - Fri, 8:00-22:00</p>
            </div>
          </div>
        </div>
        <div className="contact-right">
          <div className="details-container">
            <h4>GET IN TOUCH</h4>
            <div className="social-icons">
              <a href="#"><FacebookIcon /></a>
              <a href="#"><InstagramIcon /></a>
              <a href="#"><GoogleIcon /></a>
            </div>
          </div>
          <form ref={form} onSubmit={sendEmail} className="contact-form">
            <div className="form-group">
              <input type="text" name="user_name" placeholder="First Name" required />
              <input type="email" name="user_email" placeholder="Email" required />
            </div>
            <div className="form-group">
              <textarea name="message" placeholder="Your Message" rows="4" required />
            </div>
            <button type="submit">SEND MESSAGE</button>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
    </>
  );
};

export default Contacts;

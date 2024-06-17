
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEarthAsia,
  faMoneyCheck,
  faComments,
  faHandDots,
} 
from '@fortawesome/free-solid-svg-icons';
import './About.css';
import Hero from './Hero'
import wen from "../Assets/wen-about.jpg";

const About = () => {
  return (
    <>
      <Hero
      cName="hero-about"
      heroImg={wen}
      title="About"
      btnClass="hide"
      />
      <div className="about-container">
        <div className="about-content">
          <h1 className="title">About Suqasa</h1>
          <div className="about-div">
            <img src="https://plus.unsplash.com/premium_photo-1661883982941-50af7720a6ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YmVhdXRpZnVsJTIwaG91c2V8ZW58MHx8MHx8fDA%3D" alt="House" />
            <div className="description-about">
              <p>Welcome to Suqasa, your one-stop shop for finding your dream property in Kenya.</p>
              <p>Founded in 2024, Suqasa was established with a vision to simplify the property search process in Kenya. Our user-friendly platform connects property seekers with a diverse range of properties, from cozy apartments to sprawling villas, across all regions of Kenya.</p>
            </div>
          </div>
          <h2 className="subtitle">Our Mission</h2>
          <div className="mission">
            <p className="description-mission">At Suqasa, our mission is to empower property seekers and sellers by providing a transparent and efficient platform for buying and selling properties in Kenya. We strive to streamline the search process, facilitate smooth transactions, and empower users to make informed decisions.</p>
            <img src="https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YmVhdXRpZnVsJTIwaG91c2V8ZW58MHx8MHx8fDA%3D" alt="Handshake" />
          </div>
          <h2 className="subtitle">What Sets Us Apart?</h2>
          <div className="values">
            <img src="https://images.unsplash.com/photo-1628745277866-ff9305ac52cc?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJlYXV0aWZ1bCUyMGhvdXNlfGVufDB8fDB8fHww" alt="Magnifying Glass" />
            <ul className="feature-list">
              <li className="feature-item">
                <FontAwesomeIcon icon={faEarthAsia} className="icon" />
                <strong>Wide Selection:</strong> Browse through a comprehensive listing of properties across Kenya, including houses, apartments, land, and commercial properties.
              </li>
              <li className="feature-item">
                <FontAwesomeIcon icon={faMoneyCheck} className="icon" />
                <strong>Detailed Listings:</strong> Each property listing provides high-quality photos, informative descriptions, key features, and location details.
              </li>
              <li className="feature-item">
                <FontAwesomeIcon icon={faComments} className="icon" />
                <strong>Easy Search Tools:</strong> Utilize our advanced search filters to narrow down your search based on location, price range, property type, and desired features.
              </li>
              <li className="feature-item">
                <FontAwesomeIcon icon={faHandDots} className="icon" />
                <strong>Direct Communication:</strong> Contact sellers or listing agents directly through our platform to schedule viewings and inquire about properties.
              </li>
              <li className="feature-item">
                <FontAwesomeIcon icon={faEarthAsia} className="icon" />
                <strong>Up-to-Date Listings:</strong> Our listings are constantly updated to ensure you have access to the latest properties available in the market.
              </li>
            </ul>
          </div>
          <h2 className="subtitle">Our Vision for the Future</h2>
          <div className="vision">
            <p className="description-vision">Looking ahead, Suqasa aspires to become the leading online platform for property transactions in Kenya. We aim to revolutionize the property search experience by leveraging technology and fostering a trusted community of property buyers, sellers, and agents.</p>
            <img src="https://images.unsplash.com/photo-1492889971304-ac16ab4a4a5a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYXV0aWZ1bCUyMGhvdXNlfGVufDB8fDB8fHww" alt="Future Vision" />
          </div>
        </div>
      </div>
    </>
  );
};

export default About;

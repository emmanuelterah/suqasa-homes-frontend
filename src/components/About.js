
import React from 'react';
import './About.css';
import Hero from './Hero'
import wen from "../Assets/wen-about.jpg";
import MissionStatement from './MissionStatement';
import wenn from "../Assets/city4.jpg"

const About = () => {
  return (
    <>
      <Hero
      cName="hero-about"
      heroImg={wen}
      title="About"
      btnClass="hide"
      />
      <section className="History">
          <h2 className="section-heading">Suqasa - Your Ideal Property App.</h2>
          <p>
          Founded in 2024, Suqasa was established with a vision to simplify the property search process in Kenya. Our user-friendly platform connects property seekers with a diverse range of properties, from cozy apartments to sprawling villas, across all regions of Kenya. We provide detailed property listings, comprehensive search filters, and real-time updates to ensure users find their ideal homes quickly and efficiently. At Suqasa, we are committed to enhancing the real estate experience by making it more accessible, transparent, and efficient for both property seekers and sellers.
          </p>
          <img src={wenn}/>
          <MissionStatement/>
        </section>
    </>
  );
};

export default About;


import React from 'react';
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
      <section className="History">
          <h2 className="section-heading">Suqasa - Your Ideal Property App.</h2>
          <p>
          Founded in 2024, Suqasa was established with a vision to simplify the property search process in Kenya. Our user-friendly platform connects property seekers with a diverse range of properties, from cozy apartments to sprawling villas, across all regions of Kenya.
          </p>
        </section>
    </>
  );
};

export default About;

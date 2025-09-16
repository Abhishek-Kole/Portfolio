import React from 'react';
import { personalInfo } from '../data.js';
import '../css/About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <h2 className="about-heading">About Me</h2>
      {personalInfo.about.map((paragraph, index) => (
        <p key={index} className="about-text">{paragraph}</p>
      ))}
    </section>
  );
};

export default About;
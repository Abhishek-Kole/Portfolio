import React from 'react';
import { personalInfo } from '../data.js';
import '../css/Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <h2 className="contact-heading">Get in Touch</h2>
      <div className="contact-details">
        <p>
          Email: <a href={`mailto:${personalInfo.contact.email}`} className="contact-link">
            {personalInfo.contact.email}
          </a>
        </p>
        <p>Phone: {personalInfo.contact.phone}</p>
        <p>Location: {personalInfo.contact.location}</p>
      </div>
    </section>
  );
};

export default Contact;
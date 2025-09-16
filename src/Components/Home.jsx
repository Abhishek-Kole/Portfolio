import React from 'react';
import { FaLinkedin, FaGithub, FaFileDownload } from 'react-icons/fa';
import { saveAs } from 'file-saver';
import { personalInfo } from '../data.js';
import '../css/Home.css';

const Home = () => {
  const handleDownload = () => {
    saveAs(
      `${import.meta.env.BASE_URL}${personalInfo.resumeFileName}`,
      personalInfo.resumeFileName
    );
  };

  return (
    <section id="home" className="home">
      <div className="home-content">
        <h1>{personalInfo.name}</h1>
        <p className="tagline">{personalInfo.tagline}</p>
        <div className="social-icons">
          <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>
          <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
        </div>
        <button onClick={handleDownload} className="resume-btn">
          <FaFileDownload className="resume-btn-icon" />
          Download Resume
        </button>
      </div>
    </section>
  );
};

export default Home;
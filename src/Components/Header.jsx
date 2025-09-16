import React, { useState } from 'react';
import { personalInfo } from '../data.js';
import { FaBars } from 'react-icons/fa'; 
import '../css/Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        <a href="#home" className="header-brand">
          {personalInfo.name}
        </a>
        <button className="mobile-menu-toggle" onClick={toggleMobileMenu}>
          <FaBars />
        </button>
        <nav className={`header-nav ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul>
            <li><a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a></li>
            <li><a href="#skills" onClick={() => setIsMobileMenuOpen(false)}>Skills</a></li>
            <li><a href="#projects" onClick={() => setIsMobileMenuOpen(false)}>Projects</a></li>
            <li><a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
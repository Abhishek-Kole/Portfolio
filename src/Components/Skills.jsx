import React from 'react';
import { skills } from '../data.js';
import '../css/Skills.css';

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <h2 className="skills-heading">Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div key={index} className="skill-card">
            <h3 className="skill-category">{skill.category}</h3>
            <p className="skill-items">{skill.items}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
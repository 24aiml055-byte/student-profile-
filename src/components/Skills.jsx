import React from 'react';
import './Skills.css';

function Skills({ skillList }) {
  return (
    <section id="skills">
      <h2>My Skills</h2>
      <ul className="skills-list">
        {skillList.map((skill) => (
          <li key={skill} className="skill-item">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;

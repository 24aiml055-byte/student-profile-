import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about" className="about-container">
      <h2>About Me</h2>
      <p>
        I am currently pursuing my B.Tech degree at Charotar University of Science and Technology (CHARUSAT). 
        I am interested in learning new web technologies, building simple web applications, and practicing my programming skills.
      </p>
      <div className="education-box">
        <h3>Education</h3>
        <p><strong>B.Tech in Artificial Intelligence and Machine Learning (AIML)</strong></p>
        <p>Charotar University of Science and Technology | 2024 - Present</p>
      </div>
    </section>
  );
}

export default About;

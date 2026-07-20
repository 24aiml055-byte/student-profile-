import React from 'react';
import './Projects.css';

function Projects({ projectsList }) {
  return (
    <section id="projects" className="projects-container">
      <h2>My Projects</h2>
      <div className="projects-list">
        {projectsList.map((project, index) => (
          <div key={index} className="project-item">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

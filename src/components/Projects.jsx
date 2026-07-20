import React from 'react';
import './Projects.css';

function Projects({ projectsList }) {
  const defaultProjects = [
    {
      title: 'Paper Trail',
      description: 'A web platform designed to fetch research papers for everyone to make their work easy and search academic literature efficiently.',
      technologies: ['React 19', 'JavaScript', 'REST APIs', 'Vite']
    },
    {
      title: 'Student Portfolio SPA',
      description: 'A reactive multi-page portfolio web application featuring client-side routing, theme toggling, and real-time form state management.',
      technologies: ['React Router v6', 'React Hooks (useState)', 'Vanilla CSS', 'HTML5']
    },
    {
      title: 'Task Tracker Dashboard',
      description: 'An interactive productivity dashboard enabling users to create, filter, and track daily tasks with persistence and state updates.',
      technologies: ['React', 'Context API', 'LocalStorage', 'Flexbox']
    }
  ];

  const listToRender = (projectsList && projectsList.length >= 3) ? projectsList : defaultProjects;

  return (
    <section id="projects" className="projects-container">
      <h2>My Projects</h2>
      <p className="projects-subtitle">Here are some of the key projects I have built:</p>
      
      <div className="projects-grid">
        {listToRender.map((project, index) => (
          <div key={index} className="project-card">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            
            {project.technologies && (
              <div className="tech-stack">
                <strong className="tech-label">Technologies Used:</strong>
                <div className="tech-tags">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

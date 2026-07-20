import React from 'react';
import Header from './Header';
import About from './About';
import Skills from './Skills';

function Home({ name, themeColor, skills }) {
  const defaultSkills = skills || [
    'HTML5 & Semantic Markup',
    'CSS3 & Flexbox Layouts',
    'JavaScript Basics',
    'React.js Library',
    'Vite Build Tooling'
  ];

  return (
    <div className="home-container">
      <Header name={name || 'Vidhin Sagpariya'} themeColor={themeColor || '#2980b9'} />
      <About />
      <Skills skillList={defaultSkills} />
    </div>
  );
}

export default Home;

import React from 'react';
import NavBar from './components/NavBar';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';

function App() {
  // Simple student details to pass as props
  const name = 'Vidhin Sagpariya';
  const themeColor = '#2980b9'; // Clean blue color passed to header as prop

  // A simple array of strings representing skills
  const skills = [
    'HTML5 & Semantic Markup',
    'CSS3 & Flexbox Layouts',
    'JavaScript Basics',
    'React.js Library',
    'Vite Build Tooling'
  ];

  const projects = [
    {
      title: 'Paper Trail',
      description: 'A web platform designed to fetch research papers for everyone to make their work easy and search academic literature efficiently.'
    }
  ];

  return (
    <div className="app-container">
      <NavBar />
      <main>
        <Header name={name} themeColor={themeColor} />
        <About />
        <Skills skillList={skills} />
        <Projects projectsList={projects} />
        <Footer />
      </main>
    </div>
  );
}

export default App;

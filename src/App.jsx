import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './components/Home';
import Projects from './components/Projects';
import Contact from './components/Contact';
import NotFound from './components/NotFound';
import Footer from './components/Footer';
import './App.css';

function App() {
  // Bonus: Dark / Light Mode Toggle using useState
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode((prevMode) => !prevMode);
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [darkMode]);

  // Student props data
  const name = 'Vidhin Sagpariya';
  const themeColor = '#2980b9';

  const skills = [
    'HTML5 & Semantic Markup',
    'CSS3 & Flexbox Layouts',
    'JavaScript Basics',
    'React.js & React Router v6',
    'State Management (useState)',
    'Vite Build Tooling'
  ];

  // Projects list with title, description, and technologies used (Requirement 7)
  const projects = [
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

  return (
    <div className={`app-container ${darkMode ? 'dark-theme' : ''}`}>
      <NavBar darkMode={darkMode} toggleTheme={toggleTheme} />
      <main>
        <Routes>
          <Route 
            path="/" 
            element={<Home name={name} themeColor={themeColor} skills={skills} />} 
          />
          <Route 
            path="/projects" 
            element={<Projects projectsList={projects} />} 
          />
          <Route 
            path="/contact" 
            element={<Contact />} 
          />
          <Route 
            path="*" 
            element={<NotFound />} 
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;

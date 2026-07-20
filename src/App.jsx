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
  // State Hook: Managing Dark / Light Theme Toggle State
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

  // Student details to pass as props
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

  const projects = [
    {
      title: 'Paper Trail',
      description: 'A web platform designed to fetch research papers for everyone to make their work easy and search academic literature efficiently.'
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
          {/* 404 Not Found Fallback Route */}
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

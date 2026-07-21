import React from 'react';
import { NavLink } from 'react-router-dom';
import './NavBar.css';

function NavBar({ darkMode, toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <NavLink to="/">
          <span className="logo-badge">VS</span>
          <span className="logo-text">Portfolio</span>
        </NavLink>
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/projects" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            Projects
          </NavLink>
        </li>
        <li>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            Contact
          </NavLink>
        </li>
      </ul>
      <button 
        className="theme-toggle-btn" 
        onClick={toggleTheme} 
        aria-label="Toggle theme"
        title="Toggle Dark/Light Mode"
      >
        <span className="theme-icon">{darkMode ? '☀️' : '🌙'}</span>
        <span className="theme-text">{darkMode ? 'Light' : 'Dark'}</span>
      </button>
    </nav>
  );
}

export default NavBar;

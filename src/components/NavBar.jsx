import React from 'react';
import { NavLink } from 'react-router-dom';
import './NavBar.css';

function NavBar({ darkMode, toggleTheme }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">
        <NavLink to="/">My Profile</NavLink>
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
      <button className="theme-toggle-btn" onClick={toggleTheme} title="Toggle Dark/Light Mode">
        {darkMode ? '☀️ Light' : '🌙 Dark'}
      </button>
    </nav>
  );
}

export default NavBar;

import React from 'react';
import './Header.css';

function Header({ name, themeColor }) {
  // Use the themeColor passed via props, or fallback to a standard color
  const titleStyle = {
    color: themeColor || '#3498db'
  };

  return (
    <header className="header-banner" id="home">
      <h1 style={titleStyle}>Welcome to {name}'s Student Profile</h1>
      <p className="subtitle">B.Tech Student | Learning Advanced Web Development</p>
    </header>
  );
}

export default Header;

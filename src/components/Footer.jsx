import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer-box" id="contact">
      <p>Contact: <a href="mailto:24aiml055@charusat.edu.in">24aiml055@charusat.edu.in</a></p>
      <p className="copyright-text">&copy; {new Date().getFullYear()} My Student Portfolio. All rights reserved.</p>
    </footer>
  );
}

export default Footer;

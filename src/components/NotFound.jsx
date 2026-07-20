import React from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <div className="notfound-container">
      <h1 className="error-code">404</h1>
      <h2>Oops! Page Not Found</h2>
      <p>The page path you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn-home">
        👈 Back to Home
      </Link>
    </div>
  );
}

export default NotFound;

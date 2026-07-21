import React from 'react';

function Spinner({ message = 'Loading repositories...' }) {
  return (
    <div className="spinner-container" role="status" aria-live="polite">
      <div className="spinner" aria-label="Loading"></div>
      <p className="spinner-message">{message}</p>
    </div>
  );
}

export default Spinner;

import React from 'react';

function ErrorMessage({ message = 'Failed to fetch repositories.', onRetry }) {
  return (
    <div className="error-container" role="alert">
      <div className="error-icon">⚠️</div>
      <h3 className="error-title">Oops! Something went wrong</h3>
      <p className="error-text">{message}</p>
      {onRetry && (
        <button className="retry-btn" onClick={onRetry} type="button">
          🔄 Retry
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;

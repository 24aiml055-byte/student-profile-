import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  // useState variable 1: Managing controlled form input state
  const [message, setMessage] = useState('');
  const [senderName, setSenderName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // useState variable 2: Toggling visibility of help / information section
  const [showInfo, setShowInfo] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="contact-container" id="contact">
      <h2>Contact Me</h2>
      <p className="contact-subtitle">Get in touch or leave a message below!</p>

      {/* Requirement 8: Second useState variable to toggle visibility of a help/info section */}
      <div className="info-toggle-section">
        <button 
          type="button" 
          className="btn-toggle-info" 
          onClick={() => setShowInfo((prev) => !prev)}
        >
          {showInfo ? '🙈 Hide Guidance' : 'ℹ️ Need Info / Instructions?'}
        </button>

        {showInfo && (
          <div className="info-box">
            💡 <strong>Help & Guidance:</strong> Type your name and message in the form below. As you type, your message will be rendered live in real time with an active character counter!
          </div>
        )}
      </div>

      {submitted ? (
        <div className="success-message">
          🎉 Thank you{senderName ? `, ${senderName}` : ''}! Your message has been sent successfully.
          <button 
            className="btn-reset"
            onClick={() => {
              setMessage('');
              setSenderName('');
              setSubmitted(false);
            }}
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="senderName">Your Name</label>
            <input
              type="text"
              id="senderName"
              placeholder="e.g. Vidhin Sagpariya"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="messageInput">Message (Controlled Input) *</label>
            <textarea
              id="messageInput"
              rows="4"
              placeholder="Start typing your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
            
            {/* Bonus: Live Character Counter */}
            <div className="character-counter">
              Character Count: <span>{message.length}</span> characters
            </div>
          </div>

          {/* Requirement 8: Display typed text in real time below input */}
          <div className="live-preview-box">
            <h4>💬 Live Real-Time Message Preview:</h4>
            <p className="preview-text">
              {message ? message : <em>(Your typed text will appear here in real time as you type...)</em>}
            </p>
          </div>

          <button type="submit" className="btn-submit">
            Send Message 🚀
          </button>
        </form>
      )}
    </div>
  );
}

export default Contact;

import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  // useState variable 1: Managing controlled form input state & live character counter
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  // useState variable 2: Toggling UI visibility (Help Tooltip / Info Box)
  const [showTooltip, setShowTooltip] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      setSubmitted(true);
    }
  };

  const toggleTooltip = () => {
    setShowTooltip((prev) => !prev);
  };

  return (
    <div className="contact-container" id="contact">
      <h2>Contact Me</h2>
      <p className="contact-subtitle">Get in touch or leave a message!</p>

      {/* Visibility Toggle Button (useState variable #2) */}
      <div className="tooltip-section">
        <button 
          type="button" 
          className="btn-toggle-help" 
          onClick={toggleTooltip}
        >
          {showTooltip ? '🙈 Hide Form Tips' : '💡 Need help filling out?'}
        </button>

        {showTooltip && (
          <div className="help-box">
            📌 <strong>Quick Tip:</strong> Enter your full name, email address, and a brief description of your inquiry or message. We value your feedback!
          </div>
        )}
      </div>

      {submitted ? (
        <div className="success-message">
          🎉 Thank you, <strong>{formData.name}</strong>! Your message has been recorded.
          <button 
            className="btn-reset"
            onClick={() => {
              setFormData({ name: '', email: '', message: '' });
              setSubmitted(false);
            }}
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g. Vidhin Sagpariya"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="e.g. vidhin@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Type your message here..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            {/* Live Character Count Requirement */}
            <div className="character-count">
              Character Count: <span>{formData.message.length}</span> characters
            </div>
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

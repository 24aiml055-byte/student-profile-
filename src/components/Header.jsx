import React, { useRef, useEffect } from 'react';
import avatarImg from '../assets/cowboy-avatar.jpg';
import heroBgVideo from '../assets/hero-bg.mp4';
import './Header.css';

function Header({ name, themeColor }) {
  const displayName = name || 'Vidhin Sagpariya';
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch((err) => {
        console.warn('Video autoplay prevented:', err);
      });
    }
  }, []);

  return (
    <header className="header-banner" id="home">
      {/* Live Animated Background Video */}
      <video
        ref={videoRef}
        className="hero-video-bg"
        autoPlay
        loop
        muted
        playsInline
        src={heroBgVideo}
      >
        <source src={heroBgVideo} type="video/mp4" />
      </video>

      {/* Subtle Dark Overlay for High Visibility and Contrast */}
      <div className="hero-video-overlay"></div>

      {/* Hero Content */}
      <div className="header-hero flex-header">
        <div className="avatar-wrapper">
          <div className="avatar-ring"></div>
          <div className="avatar-box">
            <img src={avatarImg} alt={displayName} className="avatar-img" />
          </div>
        </div>

        <div className="header-intro">
          <div className="status-badge">
            <span className="status-dot"></span>
            <span>Available for opportunities</span>
          </div>
          <h1 className="header-title">
            Hi, I'm <span className="gradient-text">{displayName}</span> 👋
          </h1>
          <p className="subtitle">
            B.Tech Student &amp; Passionate Web Developer crafting reactive web applications.
          </p>
          
          <div className="header-pills">
            <span className="header-pill">🎓 CHARUSAT University</span>
            <span className="header-pill">💻 React &amp; Modern JS</span>
            <span className="header-pill">🚀 Web Development</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

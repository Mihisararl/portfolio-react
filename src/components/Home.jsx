import React from 'react';
import profileImg from '../assets/lm.jpeg';

const Home = () => (
  <section id="home" className="section home-section">
    <div className="container">
      <div className="home-grid">
        <div className="home-content">
          <div className="home-badge">Welcome to my Portfolio</div>
          <h1 className="home-title-new">
            Full-Stack
            <br />
            Developer
          </h1>
          <p className="home-description-new">
           Blending design and code to bring visions to life.
          </p>
          <p className="home-subtitle-new">
            I craft elegant solutions to complex problems, specializing in modern web technologies
            and creating seamless user experiences.
          </p>
          <div className="home-buttons">
            <a href="#contact" className="btn-primary">
              Let's Connect
            </a>
            <a href="/LihiniMihisara.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              View My CV
            </a>
          </div>

        </div>
        <div className="home-image-container">
          <div className="home-image-glow"></div>
          <div className="home-image-wrapper">
            <img
              src={profileImg}
              alt="Profile"
              className="home-profile-image"
            />

            <div className="home-image-border"></div>
          </div>
          <div className="floating-badge badge-1">React</div>
          <div className="floating-badge badge-2">Node.js</div>
          <div className="floating-badge badge-3">Python</div>
          <div className="floating-badge badge-4">Java</div>
          <div className="floating-badge badge-5">HTML</div>
        </div>
      </div>
    </div>
    <div className="home-decoration">
      <div className="grid-background"></div>
    </div>
  </section>
);

export default Home;
import React from "react";
import coffeeImg from "../assets/coffee.jpg"
import plasticleImg from "../assets/plasticle.jpg"
import musicImg from "../assets/music.jpg"
import serviceImg from "../assets/service.jpg"
import mmImg from "../assets/mm.jpg"
import healthImg from "../assets/health.jpg"

const Projects = () => {
  const projects = [
    {
      title: "PET Bottle Recycling Management System",
      subtitle: "Plasticle - Full-Stack Web & Mobile Application",
      description:
        "Developed a comprehensive recycling management system with web and mobile applications to support recycling operations. Created efficient allocation and mapping features, enabling real-time tracking, and delivered clear reporting dashboards that improved operational visibility and decision-making.",
      tech: ["Next.js", "Node.js", "MongoDB", "Express", "React", "React Native", "Google Maps API"],
      imageClass: "green",
      image: plasticleImg,
      icon: "recycle",
      links: {
        webDemo: "https://drive.google.com/file/d/15BrqUu2W-Idkv2UNa5y3IaH_MLWerqnL/view?usp=drive_link",
        mobileDemo: "https://drive.google.com/file/d/1zG6Zwk52KcPaSijhHoZrvcrk9vejQVo8/view?usp=drive_link",
        code: "https://github.com/Mihisararl/Plasticle",
      },
    },
    {
      title: "Entertainment Website - Laravel",
      subtitle: "Laravel-Based Music Blog Platform",
      description:
        "Created a music blog posting website using Laravel with Blade templates, connecting frontend and backend APIs with MySQL Database. Implemented user authentication, CRUD operations, RESTful API integration, and designed a responsive UI with Tailwind CSS.",
      tech: ["Laravel", "Blade Templates", "MySQL", "Tailwind CSS", "HTML"],
      imageClass: "pink",
      image: musicImg,
      icon: "music",
      links: {
        demo: "https://drive.google.com/file/d/1LMhBPQ5ShfBMHyW7TGi7l2KQuZBSliC0/view?usp=drive_link",
        code: "https://github.com/Mihisararl/musicblogweb/tree/master",
      },
    },
    {
      title: "Digital Service Marketplace",
      subtitle: "Complete UI/UX Design Project",
      description:
        "Designed the complete UI/UX for a digital service marketplace connecting service seekers with service providers. Created comprehensive user flows, wireframes, and fully interactive prototypes including onboarding, dashboards, request management, and responsive screens.",
      tech: ["Figma", "UI/UX Design", "Prototyping", "Wireframing"],
      imageClass: "purple",
      image: serviceImg,
      icon: "design",
      links: {
        design: "https://www.figma.com/design/PRfViLXIxDWyLxuIJHM8gq/HireRight--225072G?node-id=0-1&t=ZAd6vrvwPm0R0nWF-1",
      },
    },
    {
      title: "Music Player Web Application",
      subtitle: "Interactive Audio Player",
      description:
        "Developed a simple and clean music player web application with core functionality including play, pause, track selection, and UI interaction features. Designed with a minimal interface to ensure smooth audio playback and an intuitive user experience.",
      tech: ["HTML", "CSS", "JavaScript"],
      imageClass: "blue",
      image: mmImg,
      icon: "player",
      links: {
        demo: "https://drive.google.com/file/d/1QNLGX-uchoZowx63OmXA8K6pnWVJk-30/view?usp=drive_link",
        code: "https://github.com/Mihisararl/javascript-music-player.git",
      },
    },
    {
      title: "Healthcare Platform",
      subtitle: "Mobile UI/UX Design",
      description:
        "Contributed as the mobile UI/UX designer for a group project creating a modern healthcare service platform. Designed clean and user-friendly mobile screens for appointment booking, medical history access, patient onboarding, and profile management with interactive mobile prototypes.",
      tech: ["Figma", "UI/UX Design", "Mobile Design", "Prototyping"],
      imageClass: "teal",
      image: healthImg,
      icon: "health",
      links: {
        design: "https://www.figma.com/design/kQNktBFgqEPrfLlXoqlOQg/HackElite2.0?node-id=0-1&t=l0gEovAks7yvVuX5-1",
      },
    },
    {
      title: "Coffee Ordering App - UI/UX",
      subtitle: "Mobile Application UI Design",
      description:
        "Created a visually appealing and simple mobile interface for an online coffee ordering app. Designed intuitive screens for browsing coffee items, customizing orders, managing the cart, and tracking deliveries. Includes a clickable interactive prototype.",
      tech: ["Figma", "UI Design", "Mobile App", "Prototyping"],
      imageClass: "orange",
      image: coffeeImg,
      links: {
        design: "https://www.figma.com/proto/YEyf9PopVwihYlGfM7JY8J/Order-Coffee?node-id=0-1&t=5fYSIaAPXjQK1hky-1",
      },
    },
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card">
              <div className={`project-image ${project.imageClass}`}>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-img"
                  />
                ) : (
                  <svg
                    className="project-icon"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                )}
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tech-tags">
                  {project.tech.map((tech, techIdx) => (
                    <span key={techIdx} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-links">
                  {project.links.webDemo && (
                    <a href={project.links.webDemo} className="project-link">
                      Live Demo
                    </a>
                  )}
                  {project.links.demo && (
                    <a href={project.links.demo} className="project-link">
                      Live Demo
                    </a>
                  )}
                  {project.links.design && (
                    <a href={project.links.design} className="project-link">
                      Design
                    </a>
                  )}
                  {project.links.code && (
                    <a href={project.links.code} className="project-link">
                      Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

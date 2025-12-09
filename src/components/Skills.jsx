import React, { useState, useEffect } from 'react';
import { Code2, Server, Database, Palette, Smartphone, FileCode, Braces, Layout, Paintbrush, Zap, Coffee, Box, FileJson, Figma, Pen, Image, Layers, GitBranch, Github, Code } from 'lucide-react';

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skillCategories = [
    {
      id: 'frontend',
      title: "Frontend",
      icon: <Code2 className="skill-icon" />,
      technologies: [
        { name: "React", icon: <Braces className="tech-icon-svg" /> },
        { name: "JavaScript", icon: <FileCode className="tech-icon-svg" /> },
        { name: "HTML", icon: <Layout className="tech-icon-svg" /> },
        { name: "CSS", icon: <Paintbrush className="tech-icon-svg" /> },
        { name: "Tailwind CSS", icon: <Zap className="tech-icon-svg" /> }
      ],

    },
    {
      id: 'backend',
      title: "Backend",
      icon: <Server className="skill-icon" />,
      technologies: [
        { name: "Node.js", icon: <Server className="tech-icon-svg" /> },
        { name: "Express", icon: <Coffee className="tech-icon-svg" /> },
        { name: "Java", icon: <Coffee className="tech-icon-svg" /> },
        { name: "PHP", icon: <Code className="tech-icon-svg" /> },
        { name: "REST API", icon: <FileJson className="tech-icon-svg" /> }
      ],

    },
    {
      id: 'database',
      title: "Database",
      icon: <Database className="skill-icon" />,
      technologies: [
        { name: "MongoDB", icon: <Database className="tech-icon-svg" /> },
        { name: "MySQL", icon: <Database className="tech-icon-svg" /> },
        { name: "SQL Queries", icon: <Database className="tech-icon-svg" /> }
      ],

    },
    {
      id: 'uiux',
      title: "UI/UX",
      icon: <Palette className="skill-icon" />,
      technologies: [
        { name: "Figma", icon: <Figma className="tech-icon-svg" /> },
        { name: "Wireframing", icon: <Pen className="tech-icon-svg" /> },
        { name: "Prototype", icon: <Layers className="tech-icon-svg" /> },
        { name: "GIMP", icon: <Image className="tech-icon-svg" /> }
      ],

    },
    {
      id: 'mobile',
      title: "Mobile Development",
      icon: <Smartphone className="skill-icon" />,
      technologies: [
        { name: "React Native", icon: <Smartphone className="tech-icon-svg" /> },
        { name: "Responsive Design", icon: <Layout className="tech-icon-svg" /> },
        { name: "Expo", icon: <Box className="tech-icon-svg" /> }
      ],

    },
    {
      id: 'other',
      title: "Other Tools",
      icon: <Code className="skill-icon" />,
      technologies: [
        { name: "Git", icon: <GitBranch className="tech-icon-svg" /> },
        { name: "GitHub", icon: <Github className="tech-icon-svg" /> },
        { name: "VS Code", icon: <Code className="tech-icon-svg" /> }
      ],

    }
  ];

  const getOrbitPositions = (count) => {
    const positions = [];
    const radius = 145;
    const angleStep = (2 * Math.PI) / count;

    for (let i = 0; i < count; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      positions.push({ x, y, angle });
    }
    return positions;
  };

  return (
    <section className="skills-section section" id="skills">
      <div className="container">
        {/* Header */}
        <div className={`skills-header ${isVisible ? 'visible' : ''}`}>
          <h2 className="section-title">Technical Skills</h2>
          <div className="title-underline"></div>
          <p className="skills-subtitle-text">
            Explore my technical expertise across different domains
          </p>
        </div>

        {/* Skills Orbits Grid */}
        <div className="skills-orbit-grid">
          {skillCategories.map((category, index) => {
            const positions = getOrbitPositions(category.technologies.length);

            return (
              <div
                key={category.id}
                className={`orbit-container ${isVisible ? 'visible' : ''}`}
                style={{ animationDelay: `${index * 0.15}s` }}
                onMouseEnter={() => setActiveSkill(category.id)}
                onMouseLeave={() => setActiveSkill(null)}
              >
                <div className="orbit-wrapper">
                  {/* Animated Background Glow */}
                  <div className={`orbit-glow ${category.id} ${activeSkill === category.id ? 'active' : ''}`}></div>

                  {/* Orbit Circle */}
                  <div className={`orbit-circle ${activeSkill === category.id ? 'active' : ''}`}>
                    <div className="orbit-circle-inner"></div>
                  </div>

                  {/* Center Circle */}
                  <div className={`orbit-center ${category.id} ${activeSkill === category.id ? 'active' : ''}`}>
                    <div className="orbit-center-content">
                      {category.icon}
                      <span className="orbit-center-text">{category.title}</span>

                    </div>
                  </div>

                  {/* Orbiting Technology Nodes */}
                  {category.technologies.map((tech, idx) => {
                    const pos = positions[idx];
                    return (
                      <div
                        key={idx}
                        className={`orbit-node ${activeSkill === category.id ? 'active' : ''}`}
                        style={{
                          left: '50%',
                          top: '50%',
                          transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))`,
                          animationDelay: `${idx * 0.1}s`,
                          '--x': `${pos.x}px`,
                          '--y': `${pos.y}px`
                        }}
                      >
                        {/* Connection Line */}
                        <svg
                          className="connection-line"
                          style={{
                            left: '50%',
                            top: '50%',
                            width: Math.abs(pos.x) + 60,
                            height: Math.abs(pos.y) + 60,
                            transform: `translate(-${pos.x > 0 ? '100' : '0'}%, -${pos.y > 0 ? '100' : '0'}%)`
                          }}
                        >
                          <line
                            x1={pos.x > 0 ? 0 : Math.abs(pos.x)}
                            y1={pos.y > 0 ? 0 : Math.abs(pos.y)}
                            x2={pos.x > 0 ? Math.abs(pos.x) : 0}
                            y2={pos.y > 0 ? Math.abs(pos.y) : 0}
                            className={`line ${activeSkill === category.id ? 'active' : ''}`}
                            strokeWidth="2"
                          />
                        </svg>

                        {/* Technology Node */}
                        <div className={`tech-node ${category.id}`}>
                          <span className={`tech-node-text ${activeSkill === category.id ? 'hidden' : ''}`}>
                            {tech.name}
                          </span>
                          <span className={`tech-node-icon ${activeSkill === category.id ? 'visible' : ''}`}>
                            {tech.icon}
                          </span>
                          <div className="tech-node-shine"></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
}
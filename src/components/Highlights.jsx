import React from 'react';


const Highlights = () => {
  const leadership = [
    {
      role: "Team Member",
      organization: "AIESEC in CS",
      teams: ["Digital Experience Team", "Talent Management Team", "Member Support & Training Team"],
      icon: "🌍",
      year: "2024,2025"
    },
    {
      role: "Design Team Member",
      organization: "Rotaract Club",
      description: "Nena Aruna Project Organizing Committee",
      icon: "🎨",
      year: "2024"
    },
    {
      role: "Video Editing Committee",
      organization: "Enginuity 2.0",
      description: "Volunteer Team Member",
      icon: "🎬",
      year: "2025"
    },
    {
      role: "Trainee",
      organization: "People's Bank Piliyandala",
      description: "Banking & Financial Services",
      icon: "🏦",
      year: "2023"
    },
    {
      role: "Senior Prefect",
      organization: "Sri Sumangala Girls School",
      description: "Provided leadership & coordinated school activities ",
      icon: "🎓",
      year: "2021"
    }
  ];

  return (
    <div id="highlights" className="highlights-section">
      <div className="highlights-container">
        {/* Header Section */}
        <div className="highlights-header">
          <h2 className="highlights-title">Highlights</h2>
          <p className="highlights-subtitle">
            Leadership roles and impactful experiences across diverse organizations
          </p>
        </div>

        {/* Timeline Container */}
        <div className="timeline-wrapper">
          {/* Vertical Line */}
          <div className="timeline-line"></div>

          {/* Timeline Items */}
          <div className="timeline-items">
            {leadership.map((item, idx) => (
              <div 
                key={idx} 
                className={`timeline-item ${idx % 2 === 0 ? 'left' : 'right'}`}
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div className="timeline-dot"></div>

                {/* Card Content */}
                <div className="timeline-card">
                  <div className="card-inner">
                    {/* Icon and Header */}
                    <div className="card-header">
                      <div className="card-icon">
                        {item.icon}
                      </div>
                      <div className="card-title-section">
                        <h3 className="card-role">{item.role}</h3>
                        <p className="card-organization">{item.organization}</p>
                      </div>
                    </div>

                    {/* Description */}
                    {item.description && (
                      <p className="card-description">{item.description}</p>
                    )}

                    {/* Teams */}
                    {item.teams && (
                      <div className="card-teams">
                        {item.teams.map((team, i) => (
                          <span key={i} className="team-badge">
                            {team}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Year Badge */}
                    <div className="card-footer">
                      <span className="card-year">{item.year}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Note */}
        <div className="highlights-footer">
          <p>Committed to continuous learning and making a positive impact in every role</p>
        </div>
      </div>
    </div>
  );
};

export default Highlights;
import React, { useState } from 'react';
import { experiences } from '../data/portfolio';
import './Experience.css';

const Experience: React.FC = () => {
  const [activeId, setActiveId] = useState<number>(experiences[0].id);

  const active = experiences.find(e => e.id === activeId)!;

  return (
    <section id="experience" className="experience section" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title" className="section-title">Experiencia</h2>
        <p className="section-subtitle">
          Mi trayectoria profesional y los proyectos en los que he trabajado
        </p>

        <div className="experience__layout">
          {/* Tabs */}
          <div className="experience__tabs" role="tablist" aria-label="Seleccionar empresa">
            {experiences.map(exp => (
              <button
                key={exp.id}
                role="tab"
                aria-selected={activeId === exp.id}
                aria-controls={`exp-panel-${exp.id}`}
                id={`exp-tab-${exp.id}`}
                className={`experience__tab ${activeId === exp.id ? 'experience__tab--active' : ''}`}
                onClick={() => setActiveId(exp.id)}
              >
                <span className="experience__tab-company">{exp.company}</span>
                <span className="experience__tab-period">{exp.period}</span>
              </button>
            ))}
          </div>

          {/* Panel */}
          <div
            className="experience__panel"
            role="tabpanel"
            id={`exp-panel-${active.id}`}
            aria-labelledby={`exp-tab-${active.id}`}
            key={active.id}
          >
            <div className="experience__panel-header">
              <div>
                <h3 className="experience__role">{active.role}</h3>
                <p className="experience__company">
                  <span className="experience__at">@</span>
                  {active.company}
                </p>
              </div>
              <span className="experience__period-badge">{active.period}</span>
            </div>

            <ul className="experience__list" aria-label="Responsabilidades y logros">
              {active.description.map((item, i) => (
                <li key={i} className="experience__item">
                  <span className="experience__item-dot" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="experience__tech">
              <span className="experience__tech-label">Tecnologías:</span>
              <div className="experience__tech-list">
                {active.technologies.map(tech => (
                  <span key={tech} className="experience__tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

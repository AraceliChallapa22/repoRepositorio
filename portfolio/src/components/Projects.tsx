import React, { useState } from 'react';
import { projects } from '../data/portfolio';
import './Projects.css';

const projectColors: Record<string, string> = {
  ecommerce: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  dashboard: 'linear-gradient(135deg, #06b6d4, #6366f1)',
  tasks: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
  api: 'linear-gradient(135deg, #22c55e, #06b6d4)',
  blog: 'linear-gradient(135deg, #f59e0b, #ef4444)',
  fitness: 'linear-gradient(135deg, #ef4444, #f59e0b)',
};

const projectIcons: Record<string, string> = {
  ecommerce: '🛒',
  dashboard: '📊',
  tasks: '✅',
  api: '⚡',
  blog: '✍️',
  fitness: '💪',
};

const Projects: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll ? projects : projects.filter(p => p.featured);

  return (
    <section id="projects" className="projects section" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="section-title">Proyectos</h2>
        <p className="section-subtitle">
          Una selección de mis trabajos más recientes y destacados
        </p>

        <div className="projects__grid">
          {displayed.map((project, index) => (
            <article
              key={project.id}
              className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className="project-card__image"
                style={{ background: projectColors[project.image] }}
                aria-hidden="true"
              >
                <span className="project-card__image-icon">{projectIcons[project.image]}</span>
                <div className="project-card__image-overlay" />
              </div>

              <div className="project-card__body">
                <div className="project-card__tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-card__tag">{tag}</span>
                  ))}
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>

                <div className="project-card__links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link project-card__link--live"
                      aria-label={`Ver demo de ${project.title}`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                      </svg>
                      Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link project-card__link--github"
                      aria-label={`Ver código de ${project.title} en GitHub`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                      Código
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="projects__more">
          <button
            className="projects__more-btn"
            onClick={() => setShowAll(!showAll)}
            aria-expanded={showAll}
          >
            {showAll ? 'Ver menos' : 'Ver todos los proyectos'}
            <svg
              width="18" height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              style={{ transform: showAll ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s ease' }}
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;

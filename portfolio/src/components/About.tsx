import React from 'react';
import './About.css';

const About: React.FC = () => {
  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          <div className="about__image-col">
            <div className="about__image-wrapper">
              <div className="about__image">
                <svg viewBox="0 0 300 350" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect width="300" height="350" rx="20" fill="var(--bg-card)"/>
                  <circle cx="150" cy="120" r="65" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.4)" strokeWidth="2"/>
                  <circle cx="150" cy="108" r="40" fill="rgba(99,102,241,0.25)"/>
                  <ellipse cx="150" cy="240" rx="80" ry="50" fill="rgba(99,102,241,0.15)" stroke="rgba(99,102,241,0.3)" strokeWidth="2"/>
                  <text x="150" y="120" textAnchor="middle" fill="rgba(255,255,255,0.85)" fontSize="36" fontWeight="bold">AG</text>
                  <rect x="30" y="300" width="240" height="30" rx="8" fill="rgba(99,102,241,0.1)"/>
                  <text x="150" y="321" textAnchor="middle" fill="rgba(99,102,241,0.8)" fontSize="13" fontWeight="600">Full Stack Developer</text>
                </svg>
              </div>
              <div className="about__image-decoration" aria-hidden="true" />
              <div className="about__experience-badge">
                <span className="about__experience-number">5+</span>
                <span className="about__experience-text">Años de<br/>experiencia</span>
              </div>
            </div>
          </div>

          <div className="about__content">
            <p className="about__eyebrow">Sobre mí</p>
            <h2 id="about-title" className="about__title">
              Desarrollador apasionado por crear soluciones que importan
            </h2>
            <p className="about__text">
              Soy un desarrollador Full Stack con más de 5 años de experiencia construyendo
              aplicaciones web modernas. Me especializo en React y TypeScript en el frontend,
              y Node.js con bases de datos relacionales y NoSQL en el backend.
            </p>
            <p className="about__text">
              Me apasiona escribir código limpio, escalable y bien documentado. Creo firmemente
              que la mejor tecnología es aquella que el usuario ni siquiera nota porque simplemente
              funciona de manera intuitiva.
            </p>

            <div className="about__highlights">
              <div className="about__highlight">
                <div className="about__highlight-icon" aria-hidden="true">🎯</div>
                <div>
                  <h3 className="about__highlight-title">Orientado a resultados</h3>
                  <p className="about__highlight-text">Enfocado en entregar valor real y medible en cada proyecto.</p>
                </div>
              </div>
              <div className="about__highlight">
                <div className="about__highlight-icon" aria-hidden="true">🚀</div>
                <div>
                  <h3 className="about__highlight-title">Aprendizaje continuo</h3>
                  <p className="about__highlight-text">Siempre actualizado con las últimas tecnologías y mejores prácticas.</p>
                </div>
              </div>
              <div className="about__highlight">
                <div className="about__highlight-icon" aria-hidden="true">🤝</div>
                <div>
                  <h3 className="about__highlight-title">Trabajo en equipo</h3>
                  <p className="about__highlight-text">Comunicación clara y colaboración efectiva en equipos ágiles.</p>
                </div>
              </div>
            </div>

            <div className="about__actions">
              <a href="/cv.pdf" className="about__btn about__btn--primary" download aria-label="Descargar CV en PDF">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3"/>
                </svg>
                Descargar CV
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="about__btn about__btn--secondary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
                Ver GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

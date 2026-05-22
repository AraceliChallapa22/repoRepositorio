import React, { useEffect, useState } from 'react';
import './Hero.css';

const roles = [
  'Full Stack Developer',
  'UI/UX Enthusiast',
  'React Specialist',
  'TypeScript Expert',
];

const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero grid-bg" aria-label="Presentación">
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />

      <div className="hero__container container">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            Disponible para proyectos
          </div>

          <h1 className="hero__title">
            Hola, soy{' '}
            <span className="hero__name">Alex García</span>
          </h1>

          <div className="hero__role" aria-live="polite">
            <span className="hero__role-prefix">Soy </span>
            <span className="hero__role-text">{displayed}</span>
            <span className="hero__cursor" aria-hidden="true">|</span>
          </div>

          <p className="hero__description">
            Construyo experiencias digitales modernas, rápidas y accesibles.
            Apasionado por el código limpio, el diseño intuitivo y las soluciones
            que generan impacto real.
          </p>

          <div className="hero__actions">
            <button className="hero__btn hero__btn--primary" onClick={scrollToProjects}>
              Ver proyectos
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="hero__btn hero__btn--secondary" onClick={scrollToContact}>
              Contáctame
            </button>
          </div>

          <div className="hero__stats">
            <div className="hero__stat">
              <span className="hero__stat-number">5+</span>
              <span className="hero__stat-label">Años de experiencia</span>
            </div>
            <div className="hero__stat-divider" aria-hidden="true" />
            <div className="hero__stat">
              <span className="hero__stat-number">40+</span>
              <span className="hero__stat-label">Proyectos completados</span>
            </div>
            <div className="hero__stat-divider" aria-hidden="true" />
            <div className="hero__stat">
              <span className="hero__stat-number">20+</span>
              <span className="hero__stat-label">Clientes satisfechos</span>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__avatar-wrapper animate-float">
            <div className="hero__avatar">
              <div className="hero__avatar-inner">
                <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="80" r="45" fill="rgba(99,102,241,0.2)" stroke="rgba(99,102,241,0.5)" strokeWidth="2"/>
                  <circle cx="100" cy="72" r="28" fill="rgba(99,102,241,0.3)"/>
                  <ellipse cx="100" cy="155" rx="55" ry="35" fill="rgba(99,102,241,0.2)" stroke="rgba(99,102,241,0.4)" strokeWidth="2"/>
                  <text x="100" y="82" textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="28" fontWeight="bold">AG</text>
                </svg>
              </div>
            </div>
            <div className="hero__ring hero__ring--1" />
            <div className="hero__ring hero__ring--2" />
          </div>

          <div className="hero__tech-badges">
            <div className="hero__tech-badge hero__tech-badge--1">⚛️ React</div>
            <div className="hero__tech-badge hero__tech-badge--2">🔷 TypeScript</div>
            <div className="hero__tech-badge hero__tech-badge--3">🟢 Node.js</div>
            <div className="hero__tech-badge hero__tech-badge--4">▲ Next.js</div>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator" aria-hidden="true">
        <div className="hero__scroll-mouse">
          <div className="hero__scroll-wheel" />
        </div>
        <span>Scroll</span>
      </div>
    </section>
  );
};

export default Hero;

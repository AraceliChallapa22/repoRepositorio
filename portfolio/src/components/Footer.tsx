import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__container container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon">P</span>
              <span className="footer__logo-text">ortafolio</span>
            </div>
            <p className="footer__tagline">
              Construyendo el futuro digital, una línea de código a la vez.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Navegación del pie de página">
            <div className="footer__nav-group">
              <h3 className="footer__nav-title">Navegación</h3>
              <ul>
                {['Inicio', 'Sobre mí', 'Habilidades', 'Proyectos', 'Experiencia', 'Contacto'].map((item, i) => {
                  const hrefs = ['#hero', '#about', '#skills', '#projects', '#experience', '#contact'];
                  return (
                    <li key={item}>
                      <a
                        href={hrefs[i]}
                        className="footer__nav-link"
                        onClick={(e) => {
                          e.preventDefault();
                          document.querySelector(hrefs[i])?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        {item}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="footer__nav-group">
              <h3 className="footer__nav-title">Redes</h3>
              <ul>
                <li><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer__nav-link">GitHub</a></li>
                <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer__nav-link">LinkedIn</a></li>
                <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer__nav-link">Twitter</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} Alex García. Hecho con ❤️ y TypeScript.
          </p>
          <button
            className="footer__back-top"
            onClick={scrollToTop}
            aria-label="Volver al inicio de la página"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M18 15l-6-6-6 6"/>
            </svg>
            Volver arriba
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

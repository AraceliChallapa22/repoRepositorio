import React, { useState } from 'react';
import { skills } from '../data/portfolio';
import { Skill } from '../types';
import './Skills.css';

type Category = 'all' | Skill['category'];

const categoryLabels: Record<Category, string> = {
  all: 'Todas',
  frontend: 'Frontend',
  backend: 'Backend',
  tools: 'Herramientas',
  other: 'Otros',
};

const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const categories: Category[] = ['all', 'frontend', 'backend', 'tools'];

  const filtered = activeCategory === 'all'
    ? skills
    : skills.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="skills section" aria-labelledby="skills-title">
      <div className="container">
        <h2 id="skills-title" className="section-title">Habilidades</h2>
        <p className="section-subtitle">
          Tecnologías y herramientas con las que trabajo día a día
        </p>

        <div className="skills__filters" role="tablist" aria-label="Filtrar habilidades por categoría">
          {categories.map(cat => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              className={`skills__filter ${activeCategory === cat ? 'skills__filter--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>

        <div className="skills__grid" role="list">
          {filtered.map((skill) => (
            <div key={skill.name} className="skill-card" role="listitem">
              <div className="skill-card__header">
                <span className="skill-card__icon" aria-hidden="true">{skill.icon}</span>
                <span className="skill-card__name">{skill.name}</span>
                <span className="skill-card__level">{skill.level}%</span>
              </div>
              <div className="skill-card__bar" role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100} aria-label={`${skill.name}: ${skill.level}%`}>
                <div
                  className="skill-card__bar-fill"
                  style={{ '--target-width': `${skill.level}%` } as React.CSSProperties}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="skills__extras">
          <h3 className="skills__extras-title">También trabajo con</h3>
          <div className="skills__tags">
            {['REST APIs', 'GraphQL', 'Jest', 'Cypress', 'CI/CD', 'Linux', 'Nginx', 'Webpack', 'Vite', 'Prisma', 'Socket.io', 'Redux', 'Zustand', 'React Query'].map(tag => (
              <span key={tag} className="skills__tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

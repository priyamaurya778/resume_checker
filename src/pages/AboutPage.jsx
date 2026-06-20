import React from 'react';
import { Link } from 'react-router-dom';

const missionCards = [
  {
    icon: (
      <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    ),
    title: 'Built for Students',
    desc: 'We know how daunting the job search can be when you are just starting out. SkillMatch Pro was designed to give you a clear, honest picture of where you stand — and what to do next.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    ),
    title: 'Privacy First',
    desc: 'Nothing you enter is ever sent to a server. All analysis happens locally in your browser. We do not collect, store, or sell your data.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
    ),
    title: 'Transparent Matching',
    desc: 'Our matching logic is straightforward: we tokenise job descriptions, detect tech phrases, and perform fuzzy matching. No black-box AI — just clear, rule-based analysis.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
    ),
    title: 'Always Learning',
    desc: 'We regularly update our list of recognised tech phrases, suggestion platforms, and skill categories to keep pace with the evolving job market.',
  },
];

const techStack = [
  'React 18', 'Vite 6', 'React Router v7', 'Vanilla CSS', 'CSS Custom Properties',
  'Inter (Google Fonts)', 'Outfit (Google Fonts)', 'SVG Icons', 'JavaScript ES2023',
];

export default function AboutPage() {
  return (
    <main>
      {/* Page hero */}
      <section className="page-hero" aria-label="About introduction">
        <div className="container--narrow">
          <p className="section-label">About This Tool</p>
          <h1>
            Our <span className="accent">Mission</span>
          </h1>
          <p>
            SkillMatch Pro exists to help students and early-career professionals understand
            their skill gaps, take action, and apply to jobs with confidence.
          </p>
        </div>
      </section>

      {/* About content */}
      <section className="about-section">
        <div className="container">
          {/* Intro */}
          <div className="about-intro">
            <p>
              Too many students spend hours perfecting their resume without ever knowing if their
              skills actually match the roles they are targeting. That disconnect leads to wasted
              applications, rejection emails, and lost confidence.
            </p>
            <p>
              SkillMatch Pro solves this by giving you an instant, honest analysis of how your
              skills measure up against any job description — and pointing you to the exact
              resources you need to close the gap.
            </p>
            <Link to="/matcher" id="about-cta-btn" className="btn-primary">
              Try the Matcher
            </Link>
          </div>

          {/* Mission cards */}
          <div className="about-grid" aria-label="Mission pillars">
            {missionCards.map((card, i) => (
              <article key={i} className="about-card" aria-label={card.title}>
                <div className="about-card__icon" aria-hidden="true">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </article>
            ))}
          </div>

          {/* Tech stack */}
          <div className="tech-stack" aria-label="Technology stack">
            <h2>Built With</h2>
            <div className="tech-chips" role="list">
              {techStack.map(tech => (
                <span key={tech} className="tech-chip" role="listitem">
                  <span className="tech-chip__dot" aria-hidden="true"></span>
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

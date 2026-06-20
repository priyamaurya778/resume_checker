import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
    ),
    title: 'Instant Skill Analysis',
    desc: 'Paste any job description and get a detailed breakdown of matching and missing skills in seconds.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    ),
    title: 'Smart Match Scoring',
    desc: 'Our algorithm goes beyond keyword matching to understand tech phrases like "CI/CD" and "Machine Learning".',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
    ),
    title: 'Gap Identification',
    desc: 'Clearly see which skills from the job description you are missing, so you know exactly what to learn next.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
    ),
    title: 'Learning Suggestions',
    desc: 'Get personalised recommendations on where to learn each missing skill — from Coursera to official docs.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="3"/></svg>
    ),
    title: 'Tag-Based Input',
    desc: 'Add skills as tags with a single press of Enter or comma. Quick, clean, and intuitive.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
    ),
    title: 'No Account Needed',
    desc: 'Completely free with no sign-up required. Your data stays in your browser — private by design.',
  },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="home-hero" aria-label="Introduction">
        <div className="container">
          <div className="home-hero__eyebrow">
            <span className="home-hero__eyebrow-dot" aria-hidden="true"></span>
            AI-Powered Skill Analysis
          </div>
          <h1 className="home-hero__h1">
            Find Out If Your Resume<br />
            <span className="accent">Matches The Job</span>
          </h1>
          <p className="home-hero__sub">
            Paste any job description, enter your skills, and instantly discover
            your match score, skill gaps, and what to learn next.
          </p>
          <div className="home-hero__actions">
            <Link to="/matcher" id="hero-cta-btn" className="btn-primary">
              Analyse Your Skills
            </Link>
            <Link to="/tips" id="hero-tips-btn" className="btn-outline">
              Browse Career Tips
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="home-features" aria-labelledby="features-heading">
        <div className="container">
          <p className="section-label">Why use SkillMatch Pro</p>
          <h2 className="section-title" id="features-heading">
            Everything you need to<br />land the right role
          </h2>
          <p className="section-sub">
            Built specifically for students and early-career professionals who want to
            understand and close their skill gaps.
          </p>
          <div className="feature-grid">
            {features.map((f, i) => (
              <article key={i} className="feature-card" aria-label={f.title}>
                <div className="feature-card__icon" aria-hidden="true">{f.icon}</div>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="home-how" aria-labelledby="how-heading">
        <div className="container">
          <p className="section-label">How it works</p>
          <h2 className="section-title" id="how-heading">Three steps to clarity</h2>
          <p className="section-sub">
            No complicated setup. Just paste, enter, and get your results.
          </p>
          <div className="steps-row" role="list">
            {[
              { num: '1', title: 'Paste the Job Description', desc: 'Copy any job posting from LinkedIn, Indeed, or any company website and paste it into the tool.' },
              { num: '2', title: 'Enter Your Skills',         desc: 'Type your skills one by one or paste them comma-separated. Add as many as you like.' },
              { num: '3', title: 'Get Your Report',           desc: 'See your match percentage, matched skills, gaps, and personalised learning suggestions instantly.' },
            ].map(s => (
              <div key={s.num} className="step-item" role="listitem">
                <div className="step-item__num" aria-label={`Step ${s.num}`}>{s.num}</div>
                <h3 className="step-item__title">{s.title}</h3>
                <p className="step-item__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="home-stats" aria-label="Platform statistics">
        <div className="container">
          <div className="stats-grid" role="list">
            {[
              { num: '30+',  label: 'Tech Phrases Detected' },
              { num: '4',    label: 'Verdict Tiers' },
              { num: '100%', label: 'Free to Use' },
              { num: '0',    label: 'Sign-ups Required' },
            ].map(s => (
              <div key={s.label} className="stat-cell" role="listitem">
                <div className="stat-cell__num" aria-label={`${s.num} ${s.label}`}>{s.num}</div>
                <div className="stat-cell__label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="home-cta" aria-label="Call to action">
        <div className="container">
          <div className="cta-banner">
            <h2 className="cta-banner__title">Ready to check your match?</h2>
            <p className="cta-banner__sub">
              It takes less than 2 minutes. Paste a job description and start learning
              exactly what you need to apply with confidence.
            </p>
            <Link to="/matcher" id="cta-banner-btn" className="btn-light">
              Start Matching Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

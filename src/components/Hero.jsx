import React from 'react';

/**
 * Hero section — headline, subtitle, and quick step guide.
 */
export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero__chip" aria-hidden="true">
        <span className="hero__chip-dot"></span>
        AI-Powered Skill Analysis
      </div>

      <h1 className="hero__title">
        Does Your Resume <br />
        <span className="gradient-text">Match The Job?</span>
      </h1>

      <p className="hero__subtitle">
        Paste any job description, add your skills, and instantly discover
        your match score, missing skills, and personalised learning suggestions.
      </p>

      <div className="hero__steps" role="list" aria-label="How it works">
        <div className="hero__step" role="listitem">
          <span className="hero__step-num">1</span>
          <span>Paste job description</span>
        </div>
        <span className="hero__step-sep" aria-hidden="true">→</span>
        <div className="hero__step" role="listitem">
          <span className="hero__step-num">2</span>
          <span>Enter your skills</span>
        </div>
        <span className="hero__step-sep" aria-hidden="true">→</span>
        <div className="hero__step" role="listitem">
          <span className="hero__step-num">3</span>
          <span>Get instant results</span>
        </div>
      </div>
    </section>
  );
}

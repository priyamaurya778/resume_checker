import React from 'react';

/**
 * Header component with logo and a status badge.
 */
export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="header__inner">
          <a className="logo" href="/" aria-label="Resume Skill Matcher home">
            <div className="logo__icon" aria-hidden="true">🎯</div>
            <div className="logo__text">
              <span>SkillMatch</span> Pro
            </div>
          </a>
          <div className="header__badge">Free Tool</div>
        </div>
      </div>
    </header>
  );
}

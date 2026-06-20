import React from 'react';
import { NavLink, Link } from 'react-router-dom';

/**
 * Shared Navbar — logo, nav links, theme toggle, CTA.
 * Props:
 *   isDark    {boolean}   – current theme
 *   onToggle  {() => void} – toggle callback
 */
export default function Navbar({ isDark, onToggle }) {
  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="container">
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo" aria-label="SkillMatch Pro home">
            <div className="navbar__logo-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="navbar__logo-name">
              <span>Skill</span>Match Pro
            </div>
          </Link>

          {/* Nav links */}
          <div className="navbar__nav" role="list">
            <NavLink
              to="/"
              end
              role="listitem"
              className={({ isActive }) =>
                'navbar__link' + (isActive ? ' navbar__link--active' : '')
              }
              aria-label="Home page"
            >
              Home
            </NavLink>
            <NavLink
              to="/matcher"
              role="listitem"
              className={({ isActive }) =>
                'navbar__link' + (isActive ? ' navbar__link--active' : '')
              }
              aria-label="Skill matcher tool"
            >
              Matcher
            </NavLink>
            <NavLink
              to="/tips"
              role="listitem"
              className={({ isActive }) =>
                'navbar__link' + (isActive ? ' navbar__link--active' : '')
              }
              aria-label="Resume and career tips"
            >
              Tips
            </NavLink>
            <NavLink
              to="/about"
              role="listitem"
              className={({ isActive }) =>
                'navbar__link' + (isActive ? ' navbar__link--active' : '')
              }
              aria-label="About this tool"
            >
              About
            </NavLink>
          </div>

          {/* Actions */}
          <div className="navbar__actions">
            {/* Theme toggle */}
            <span className="theme-toggle__label" aria-hidden="true">
              {isDark ? 'Dark' : 'Light'}
            </span>
            <button
              id="theme-toggle-btn"
              className={`theme-toggle${isDark ? ' theme-toggle--active' : ''}`}
              onClick={onToggle}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={isDark}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <span className="theme-toggle__knob" aria-hidden="true"></span>
            </button>

            {/* CTA */}
            <Link
              to="/matcher"
              id="nav-cta-btn"
              className="navbar__cta"
              aria-label="Go to the skill matcher"
            >
              Try Matcher
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

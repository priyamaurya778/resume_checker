import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__inner">
          <p className="footer__copy">
            &copy; {new Date().getFullYear()} SkillMatch Pro &mdash; Built for students &amp; job seekers
          </p>
          <nav className="footer__links" aria-label="Footer navigation">
            <Link to="/">Home</Link>
            <Link to="/matcher">Matcher</Link>
            <Link to="/tips">Tips</Link>
            <Link to="/about">About</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

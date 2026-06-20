import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import MatcherPage from './pages/MatcherPage.jsx';
import TipsPage from './pages/TipsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';

/**
 * App – root component.
 * Manages global theme state and provides routing via BrowserRouter.
 * Theme is persisted in localStorage so the user's preference survives page reloads.
 */
export default function App() {
  // Initialise theme from localStorage, defaulting to 'light'
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem('skillmatch-theme') === 'dark';
    } catch {
      return false;
    }
  });

  // Apply theme attribute to <html> whenever isDark changes
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('skillmatch-theme', isDark ? 'dark' : 'light');
    } catch {
      // localStorage unavailable — fail silently
    }
  }, [isDark]);

  function toggleTheme() {
    setIsDark(prev => !prev);
  }

  return (
    <BrowserRouter>
      <div className="page-wrapper">
        <Navbar isDark={isDark} onToggle={toggleTheme} />

        <Routes>
          <Route path="/"        element={<HomePage />} />
          <Route path="/matcher" element={<MatcherPage />} />
          <Route path="/tips"    element={<TipsPage />} />
          <Route path="/about"   element={<AboutPage />} />
          {/* Fallback */}
          <Route path="*"        element={<HomePage />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

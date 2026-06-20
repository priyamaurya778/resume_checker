import React, { useState, useCallback } from 'react';
import SkillsInput from '../components/SkillsInput.jsx';
import ScoreCard from '../components/ScoreCard.jsx';
import SkillsPanel from '../components/SkillsPanel.jsx';
import SuggestionsCard from '../components/SuggestionsCard.jsx';
import { matchSkills } from '../utils/skillMatcher.js';

const SAMPLE_JD = `We are looking for a passionate Full-Stack Developer to join our growing team.

Requirements:
- 3+ years of experience with React.js or Vue.js
- Strong proficiency in JavaScript (ES6+) and TypeScript
- Experience with Node.js and Express.js backends
- Familiarity with RESTful APIs and GraphQL
- Proficient in SQL and NoSQL databases (PostgreSQL, MongoDB)
- Knowledge of Docker and Kubernetes for containerisation
- Experience with CI/CD pipelines and Git version control
- Understanding of AWS or Google Cloud services
- Excellent communication skills and ability to work in an Agile team`;

export default function MatcherPage() {
  const [jobDescription, setJobDescription] = useState('');
  const [userSkills, setUserSkills]         = useState([]);
  const [results, setResults]               = useState(null);
  const [isAnalysing, setIsAnalysing]       = useState(false);
  const [charCount, setCharCount]           = useState(0);

  const canAnalyse = jobDescription.trim().length > 20 && userSkills.length > 0;

  function handleJdChange(e) {
    setJobDescription(e.target.value);
    setCharCount(e.target.value.length);
    if (results) setResults(null);
  }

  function handleSkillsChange(skills) {
    setUserSkills(skills);
    if (results) setResults(null);
  }

  function handleLoadSample() {
    setJobDescription(SAMPLE_JD);
    setCharCount(SAMPLE_JD.length);
    setResults(null);
  }

  const handleAnalyse = useCallback(async () => {
    if (!canAnalyse) return;
    setIsAnalysing(true);
    setResults(null);
    await new Promise(r => setTimeout(r, 800));
    const result = matchSkills(jobDescription, userSkills);
    setResults(result);
    setIsAnalysing(false);
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }, [jobDescription, userSkills, canAnalyse]);

  function handleReset() {
    setJobDescription('');
    setUserSkills([]);
    setResults(null);
    setCharCount(0);
  }

  return (
    <main>
      {/* Page Hero */}
      <section className="matcher-hero" aria-label="Matcher introduction">
        <div className="container">
          <h1>Resume <span className="accent">Skill Matcher</span></h1>
          <p>
            Paste a job description, enter your skills, and see how well you match
            in seconds.
          </p>
          <div className="matcher-steps" role="list" aria-label="How to use">
            {[
              { n: '1', label: 'Paste job description' },
              { n: '2', label: 'Add your skills' },
              { n: '3', label: 'Analyse match' },
            ].map((s, i) => (
              <React.Fragment key={s.n}>
                <div className="matcher-step" role="listitem">
                  <span className="matcher-step__num">{s.n}</span>
                  <span>{s.label}</span>
                </div>
                {i < 2 && <span className="matcher-step__sep" aria-hidden="true">&#8594;</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Tool */}
      <section className="tool-section">
        <div className="container">
          {/* Input grid */}
          <div className="tool-grid">
            {/* JD card */}
            <div className="card" id="jd-card">
              <div className="card__label">
                <div className="card__label-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                </div>
                <span className="card__label-text">Job Description</span>
                <span className="card__label-sub">
                  {charCount > 0 ? `${charCount} chars` : 'required'}
                </span>
              </div>
              <textarea
                id="job-description"
                className="card__textarea"
                placeholder="Paste the full job description here...&#10;&#10;Include requirements, responsibilities, and skills mentioned in the posting."
                value={jobDescription}
                onChange={handleJdChange}
                aria-label="Job description"
                aria-required="true"
                spellCheck="true"
              />
              <div className="card__actions">
                <button
                  id="load-sample-btn"
                  className="btn-ghost"
                  onClick={handleLoadSample}
                  aria-label="Load a sample job description"
                >
                  Try a sample
                </button>
              </div>
            </div>

            {/* Skills card */}
            <div className="card" id="skills-card">
              <div className="card__label">
                <div className="card__label-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                </div>
                <span className="card__label-text">Your Skills</span>
                <span className="card__label-sub">
                  {userSkills.length > 0 ? `${userSkills.length} added` : 'required'}
                </span>
              </div>
              <SkillsInput skills={userSkills} onChange={handleSkillsChange} />
            </div>
          </div>

          {/* Analyse button */}
          <div className="analyze-section">
            <button
              id="analyse-btn"
              className="btn-analyze"
              onClick={handleAnalyse}
              disabled={!canAnalyse || isAnalysing}
              aria-busy={isAnalysing}
              aria-label="Analyse skill match"
            >
              <span className="btn-analyze__inner">
                {isAnalysing ? (
                  <>
                    <span className="btn-analyze__spinner" aria-hidden="true"></span>
                    Analysing...
                  </>
                ) : (
                  'Analyse My Match'
                )}
              </span>
            </button>
          </div>

          {/* Empty state */}
          {!results && !isAnalysing && (
            <div className="empty-state" id="empty-state" aria-live="polite">
              <div className="empty-state__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </div>
              <p className="empty-state__title">Ready to analyse your match</p>
              <p className="empty-state__desc">
                Add a job description and your skills above, then click{' '}
                <strong style={{ color: 'var(--brand-600)' }}>Analyse My Match</strong>{' '}
                to get your personalised skill report.
              </p>
            </div>
          )}

          {/* Results */}
          {results && (
            <section
              id="results-section"
              className="results"
              aria-label="Analysis results"
              aria-live="polite"
            >
              <div className="results__header">
                <h2 className="results__title">Your Skill Report</h2>
                <p className="results__subtitle">
                  Based on {userSkills.length} skill{userSkills.length !== 1 ? 's' : ''} vs the job description
                </p>
              </div>

              <div className="results-grid">
                <ScoreCard
                  score={results.score}
                  matched={results.matched.length}
                  total={userSkills.length}
                  missing={results.missing.length}
                />
                <div className="skills-panels">
                  <SkillsPanel
                    title="Skills You Have"
                    skills={results.matched}
                    variant="matched"
                  />
                  <SkillsPanel
                    title="Skills You Are Missing"
                    skills={results.missing}
                    variant="missing"
                  />
                </div>
              </div>

              {results.suggestions.length > 0 && (
                <SuggestionsCard suggestions={results.suggestions} />
              )}

              <div style={{ textAlign: 'center', marginTop: '28px' }}>
                <button
                  id="reset-btn"
                  className="btn-reset"
                  onClick={handleReset}
                  aria-label="Start over with a new job description"
                >
                  Start Over
                </button>
              </div>
            </section>
          )}
        </div>
      </section>
    </main>
  );
}

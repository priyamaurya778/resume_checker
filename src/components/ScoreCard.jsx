import React, { useEffect, useRef } from 'react';

const CIRCUMFERENCE = 2 * Math.PI * 58; // r=58

function scoreInfo(score) {
  if (score >= 80) return { color: 'var(--color-green)', stroke: 'var(--color-green)', verdict: 'Excellent Match', desc: 'You have most of the skills for this role. Go ahead and apply with confidence.' };
  if (score >= 60) return { color: 'var(--brand-500)',   stroke: 'var(--brand-500)',   verdict: 'Good Match',      desc: 'You match well but a few extra skills could make you stand out.' };
  if (score >= 40) return { color: 'var(--color-amber)', stroke: 'var(--color-amber)', verdict: 'Partial Match',   desc: 'You have a foundation. Focus on the missing skills to strengthen your profile.' };
  return              { color: 'var(--color-red)',   stroke: 'var(--color-red)',   verdict: 'Needs Work',     desc: 'Significant gaps found. Use the suggestions below to level up your skills.' };
}

/**
 * ScoreCard – animated circular progress + match summary.
 * Props:
 *   score    {number} – 0-100
 *   matched  {number}
 *   total    {number}
 *   missing  {number}
 */
export default function ScoreCard({ score, matched, total, missing }) {
  const { color, stroke, verdict, desc } = scoreInfo(score);
  const dashOffset = CIRCUMFERENCE - (score / 100) * CIRCUMFERENCE;
  const fillRef = useRef(null);

  useEffect(() => {
    if (!fillRef.current) return;
    fillRef.current.style.strokeDashoffset = CIRCUMFERENCE;
    const id = requestAnimationFrame(() => {
      if (fillRef.current) fillRef.current.style.strokeDashoffset = dashOffset;
    });
    return () => cancelAnimationFrame(id);
  }, [dashOffset]);

  return (
    <div className="score-card" role="region" aria-label={`Match score: ${score}%`}>
      {/* Circular progress */}
      <div className="score-circle-wrap" aria-hidden="true">
        <svg className="score-circle-svg" viewBox="0 0 140 140">
          <circle className="score-circle-bg" cx="70" cy="70" r="58" />
          <circle
            ref={fillRef}
            className="score-circle-fill"
            cx="70"
            cy="70"
            r="58"
            stroke={stroke}
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
            style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
          />
        </svg>
        <div className="score-circle-text">
          <span className="score-pct" style={{ color }}>{score}%</span>
          <span className="score-label">match</span>
        </div>
      </div>

      {/* Verdict */}
      <div className="score-verdict" style={{ color }}>{verdict}</div>
      <div className="score-desc">{desc}</div>

      {/* Stats */}
      <div className="score-stats">
        <div className="score-stat">
          <span className="score-stat__num color-green">{matched}</span>
          <span className="score-stat__label">Matched</span>
        </div>
        <div className="score-stat">
          <span className="score-stat__num color-red">{missing}</span>
          <span className="score-stat__label">Missing</span>
        </div>
        <div className="score-stat">
          <span className="score-stat__num color-brand">{total}</span>
          <span className="score-stat__label">Your Skills</span>
        </div>
      </div>
    </div>
  );
}

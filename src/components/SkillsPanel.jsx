import React from 'react';

/**
 * SkillsPanel – coloured pill tags for matched or missing skills.
 * Props:
 *   title    {string}
 *   skills   {string[]}
 *   variant  {'matched' | 'missing'}
 */
export default function SkillsPanel({ title, skills, variant }) {
  if (skills.length === 0) return null;

  return (
    <div className={`panel panel--${variant}`} role="region" aria-label={title}>
      <div className="panel__header">
        <span className="panel__dot" aria-hidden="true"></span>
        <span className="panel__title">{title}</span>
        <span className="panel__count">{skills.length}</span>
      </div>
      <div className="panel__tags">
        {skills.map((skill, i) => (
          <span key={i} className="panel-tag" title={skill}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

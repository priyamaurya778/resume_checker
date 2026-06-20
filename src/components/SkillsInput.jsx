import React, { useState, useRef } from 'react';

/**
 * SkillsInput – tag-based skill entry with keyboard support.
 * Props:
 *   skills    {string[]}  – current skill list
 *   onChange  {(skills: string[]) => void} – callback when list changes
 */
export default function SkillsInput({ skills, onChange }) {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);

  function addSkill() {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    const newSkills = trimmed
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0 && !skills.includes(s));
    if (newSkills.length > 0) {
      onChange([...skills, ...newSkills]);
    }
    setInputValue('');
    inputRef.current?.focus();
  }

  function removeSkill(skill) {
    onChange(skills.filter(s => s !== skill));
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill();
    } else if (e.key === 'Backspace' && inputValue === '' && skills.length > 0) {
      onChange(skills.slice(0, -1));
    }
  }

  return (
    <div className="skills-input-wrapper">
      <div className="skills-input-row">
        <input
          ref={inputRef}
          id="skills-input"
          type="text"
          className="skills-text-input"
          placeholder="e.g. React, Python, SQL, Docker..."
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          aria-label="Enter a skill and press Enter or comma to add"
          autoComplete="off"
        />
        <button
          id="add-skill-btn"
          className="btn-add"
          onClick={addSkill}
          aria-label="Add skill"
          title="Add skill"
        >
          +
        </button>
      </div>

      {skills.length > 0 && (
        <div className="skills-tags" role="list" aria-label="Your skills">
          {skills.map(skill => (
            <span key={skill} className="skill-tag" role="listitem">
              {skill}
              <button
                className="skill-tag__remove"
                onClick={() => removeSkill(skill)}
                aria-label={`Remove ${skill}`}
                title={`Remove ${skill}`}
              >
                x
              </button>
            </span>
          ))}
        </div>
      )}

      <p className="skills-hint">
        {skills.length === 0
          ? 'Type a skill and press Enter or comma to add'
          : `${skills.length} skill${skills.length !== 1 ? 's' : ''} added`}
      </p>
    </div>
  );
}

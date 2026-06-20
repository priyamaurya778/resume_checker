import React from 'react';

/**
 * SuggestionsCard – personalised learning suggestions with inline skill highlights.
 * Props:
 *   suggestions {string[]}
 */
export default function SuggestionsCard({ suggestions }) {
  if (!suggestions || suggestions.length === 0) return null;

  function renderSuggestion(text) {
    const parts = text.split(/(<skill>.*?<\/skill>)/g);
    return parts.map((part, i) => {
      const match = part.match(/^<skill>(.*?)<\/skill>$/);
      if (match) {
        return (
          <strong key={i} className="suggestion-item__skill">
            {match[1]}
          </strong>
        );
      }
      return <span key={i}>{part}</span>;
    });
  }

  return (
    <div className="suggestions-card" role="region" aria-label="Learning suggestions">
      <div className="suggestions-card__header">
        <div className="suggestions-card__icon" aria-hidden="true">
          {/* Lightbulb icon */}
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 21h6M12 3a6 6 0 0 1 6 6c0 2.22-1.2 4.16-3 5.2V17H9v-2.8C7.2 13.16 6 11.22 6 9a6 6 0 0 1 6-6z" />
          </svg>
        </div>
        <h2 className="suggestions-card__title">Personalised Learning Suggestions</h2>
      </div>

      <ol className="suggestions-list" aria-label="Suggestions list">
        {suggestions.map((suggestion, i) => (
          <li key={i} className="suggestion-item" aria-label={`Suggestion ${i + 1}`}>
            <div className="suggestion-item__num" aria-hidden="true">{i + 1}</div>
            <p className="suggestion-item__text">
              {renderSuggestion(suggestion)}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

import React, { useState } from 'react';

const resumeTips = [
  {
    title: 'Tailor Your Resume for Every Job',
    desc: 'Generic resumes rarely pass ATS filters. Study the job description and mirror its language, keywords, and key skills in your resume — especially in the summary and skills sections.',
  },
  {
    title: 'Quantify Your Achievements',
    desc: 'Replace vague bullets like "improved performance" with concrete results: "Reduced API response time by 40% by optimising database queries." Numbers instantly make your impact credible.',
  },
  {
    title: 'Use Strong Action Verbs',
    desc: 'Start every bullet with a past-tense action verb: Built, Architected, Led, Reduced, Increased, Delivered. Avoid passive phrases like "Responsible for" or "Helped with".',
  },
  {
    title: 'Keep Formatting Clean and Scannable',
    desc: 'Recruiters spend an average of 7 seconds on a first pass. Use clear section headings, consistent fonts, generous white space, and no more than two pages.',
  },
  {
    title: 'Include a Skills Section',
    desc: 'List hard skills (languages, tools, frameworks) in a dedicated skills section at the top or bottom. This helps both recruiters and ATS systems immediately identify your technical profile.',
  },
  {
    title: 'Proof-Read Thoroughly',
    desc: 'Typos signal carelessness. Read your resume aloud, use a grammar checker, and ask a peer to review it before submitting to any role.',
  },
  {
    title: 'Showcase Projects and Side Work',
    desc: 'If you have limited work experience, personal projects, hackathon wins, open-source contributions, or freelance work can demonstrate real-world skill and initiative.',
  },
  {
    title: 'Optimise for ATS with Plain Text',
    desc: 'Applicant Tracking Systems struggle with graphics, tables, and unusual fonts. Use a clean template with standard section names: Work Experience, Education, Skills, Projects.',
  },
];

const interviewTips = [
  {
    title: 'Research the Company Thoroughly',
    desc: 'Know the company\'s products, mission, recent news, and the team you\'re joining. Showing genuine interest sets you apart from candidates who only read the job posting.',
  },
  {
    title: 'Prepare STAR Stories',
    desc: 'For behavioural questions ("Tell me about a time..."), structure your answers with Situation, Task, Action, and Result. Prepare 5-7 versatile stories that cover teamwork, conflict, failure, and success.',
  },
  {
    title: 'Practice Technical Questions Out Loud',
    desc: 'For technical roles, solve problems verbally while coding. Walk the interviewer through your thought process — interviewers value structured thinking as much as the final answer.',
  },
  {
    title: 'Ask Thoughtful Questions',
    desc: 'Prepare 3-5 genuine questions about the role, team dynamics, growth opportunities, and technical stack. Asking good questions signals engagement and seniority.',
  },
  {
    title: 'Master Your First 2 Minutes',
    desc: 'Your opening "Tell me about yourself" answer sets the tone. Prepare a crisp 90-second narrative: who you are, what you have built, and why you are excited about this role.',
  },
  {
    title: 'Send a Follow-Up Note',
    desc: 'Within 24 hours of the interview, send a personalised thank-you email. Reference something specific from the conversation to show you were engaged and leave a lasting impression.',
  },
];

const skillLevels = [
  {
    badge: 'Beginner',
    cls: 'badge--beginner',
    skills: ['HTML & CSS', 'Python basics', 'SQL fundamentals', 'Git version control', 'Command line basics', 'JavaScript fundamentals'],
  },
  {
    badge: 'Mid-Level',
    cls: 'badge--mid',
    skills: ['React / Vue.js', 'Node.js / Express', 'REST APIs', 'Docker basics', 'Testing (Jest, Pytest)', 'Agile / Scrum'],
  },
  {
    badge: 'Senior',
    cls: 'badge--senior',
    skills: ['System design', 'Kubernetes', 'CI/CD pipelines', 'Cloud architecture', 'Microservices', 'Performance optimisation'],
  },
];

export default function TipsPage() {
  const [activeTab, setActiveTab] = useState('resume');

  const tips = activeTab === 'resume' ? resumeTips : interviewTips;

  return (
    <main>
      {/* Page hero */}
      <section className="page-hero" aria-label="Tips introduction">
        <div className="container--narrow">
          <p className="section-label">Career Resources</p>
          <h1>
            Resume &amp; Interview <span className="accent">Tips</span>
          </h1>
          <p>
            Practical, actionable advice to help you write a standout resume and
            ace your next technical interview.
          </p>
        </div>
      </section>

      {/* Tips section */}
      <section className="tips-section">
        <div className="container">
          {/* Tab bar */}
          <div
            className="tips-tab-bar"
            role="tablist"
            aria-label="Tip categories"
          >
            <button
              id="tab-resume"
              role="tab"
              className={`tips-tab${activeTab === 'resume' ? ' tips-tab--active' : ''}`}
              aria-selected={activeTab === 'resume'}
              onClick={() => setActiveTab('resume')}
            >
              Resume Tips
            </button>
            <button
              id="tab-interview"
              role="tab"
              className={`tips-tab${activeTab === 'interview' ? ' tips-tab--active' : ''}`}
              aria-selected={activeTab === 'interview'}
              onClick={() => setActiveTab('interview')}
            >
              Interview Tips
            </button>
          </div>

          {/* Tips grid */}
          <div
            className="tips-grid"
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
          >
            {tips.map((tip, i) => (
              <article key={i} className="tip-card" aria-label={tip.title}>
                <div className="tip-card__num" aria-label={`Tip ${i + 1}`}>{i + 1}</div>
                <div>
                  <h3 className="tip-card__title">{tip.title}</h3>
                  <p className="tip-card__desc">{tip.desc}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Skill Levels Reference */}
          <div className="skills-reference" aria-labelledby="skill-levels-heading">
            <p className="section-label">Skill Level Reference</p>
            <h2 className="section-title" id="skill-levels-heading">
              What skills to target at each level
            </h2>
            <p className="section-sub">
              Use this as a guide to understand what roles typically expect from
              candidates at different experience levels.
            </p>
            <div className="skill-levels-grid">
              {skillLevels.map(level => (
                <div key={level.badge} className="skill-level-card" aria-label={`${level.badge} level skills`}>
                  <span className={`skill-level-card__badge ${level.cls}`}>{level.badge}</span>
                  <ul className="skill-level-card__list" aria-label={`${level.badge} skills list`}>
                    {level.skills.map(s => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

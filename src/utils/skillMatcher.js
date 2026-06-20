/**
 * skillMatcher.js
 * Core logic for extracting keywords from a job description and comparing
 * them to a candidate's skill list.
 */

// Common stop-words to ignore when tokenising job descriptions
const STOP_WORDS = new Set([
  'a','an','the','and','or','but','in','on','at','to','for','of','with',
  'is','are','was','were','be','been','being','have','has','had','do',
  'does','did','will','would','shall','should','may','might','must','can',
  'could','not','by','from','this','that','these','those','it','its',
  'we','you','your','our','their','their','as','if','then','than','so',
  'such','into','up','out','about','about','what','which','who','whom',
  'when','where','why','how','all','both','each','few','more','most',
  'other','some','such','no','nor','not','only','own','same','too',
  'very','s','t','just','don','should','now','d','ll','m','o','re',
  've','y','ain','aren','couldn','didn','doesn','hadn','hasn','haven',
  'isn','ma','mightn','mustn','needn','shan','shouldn','wasn','weren',
  'won','wouldn','experience','skills','knowledge','ability','strong',
  'excellent','good','great','also','including','using','ability',
  'work','working','team','understanding','support','provide','ensure',
  'develop','development','help','job','role','position','candidate',
  'required','preferred','plus','bonus','responsibilities','requirements',
  'minimum','years','year','basis','daily','within','across','multiple',
]);

/**
 * Normalise text: lowercase, remove punctuation, split into words,
 * filter stop-words, return unique meaningful tokens.
 */
function tokenise(text) {
  return [
    ...new Set(
      text
        .toLowerCase()
        .replace(/[^a-z0-9#+.\-\s]/g, ' ')  // keep #, +, . for e.g. C#, C++, Node.js
        .split(/\s+/)
        .filter(w => w.length > 1 && !STOP_WORDS.has(w))
    ),
  ];
}

/**
 * Build a list of multi-word tech phrases that commonly appear in JDs.
 * We first try to match these before falling back to single-token matching.
 */
const TECH_PHRASES = [
  'machine learning','deep learning','natural language processing','computer vision',
  'data science','data analysis','data engineering','data visualization',
  'big data','cloud computing','devops','ci/cd','continuous integration',
  'continuous deployment','version control','agile methodology','scrum master',
  'project management','product management','user experience','user interface',
  'front end','back end','full stack','web development','mobile development',
  'ios development','android development','restful api','graphql api',
  'micro services','microservices','object oriented','test driven',
  'open source','problem solving','critical thinking','attention to detail',
  'communication skills','time management','node js','next js','vue js',
  'react js','angular js','express js','spring boot','asp net','dot net',
  'aws lambda','google cloud','azure devops','power bi',
];

/**
 * Extract candidate skills (phrases first, then tokens) from a job description.
 */
export function extractJobSkills(jd) {
  const lower = jd.toLowerCase();
  const found = new Set();

  // Step 1: phrase matching
  TECH_PHRASES.forEach(phrase => {
    if (lower.includes(phrase)) found.add(phrase);
  });

  // Step 2: single-token pass
  tokenise(jd).forEach(t => found.add(t));

  return [...found];
}

/**
 * Normalise a single skill for comparison.
 * Strips spaces and special chars, lowercases.
 */
function normalise(skill) {
  return skill.toLowerCase().replace(/[^a-z0-9#+.]/g, '');
}

/**
 * Check whether a user skill matches any job skill token.
 * - Exact normalised match
 * - Substring in either direction (handles "js" matching "javascript" etc.)
 */
function skillMatches(userSkill, jobTokens) {
  const u = normalise(userSkill);
  return jobTokens.some(jt => {
    const j = normalise(jt);
    return u === j || j.includes(u) || u.includes(j);
  });
}

/**
 * Smart suggestion generator for missing skills.
 */
function generateSuggestion(skill) {
  const learningPlatforms = {
    python:       ['Codecademy', 'freeCodeCamp', 'Real Python'],
    javascript:   ['freeCodeCamp', 'javascript.info', 'MDN Web Docs'],
    react:        ['React official docs', 'Scrimba', 'Udemy'],
    sql:          ['Mode SQL Tutorial', 'W3Schools', 'Khan Academy'],
    java:         ['Oracle Java Tutorials', 'Baeldung'],
    typescript:   ['TypeScript official docs', 'Execute Program'],
    docker:       ['Docker official docs', 'KodeKloud'],
    kubernetes:   ['Kubernetes official docs', 'KodeKloud'],
    aws:          ['AWS Skill Builder', 'A Cloud Guru'],
    tensorflow:   ['TensorFlow official tutorials', 'Coursera'],
    pytorch:      ['PyTorch tutorials', 'fast.ai'],
    git:          ['Pro Git book', 'GitHub Learning Lab'],
    linux:        ['Linux Foundation', 'OverTheWire'],
    mongodb:      ['MongoDB University'],
    graphql:      ['Apollo GraphQL tutorials', 'How To GraphQL'],
    devops:       ['Linux Foundation courses', 'KodeKloud'],
    agile:        ['Scrum Alliance', 'PMI'],
    figma:        ['Figma Academy', 'YouTube Figma channel'],
  };

  const s = skill.toLowerCase();
  const key = Object.keys(learningPlatforms).find(k => s.includes(k));
  const platform = key
    ? learningPlatforms[key][0]
    : 'Coursera, Udemy, or YouTube';

  return `Learn <skill>${skill}</skill> via ${platform} — a highly sought-after skill in this role.`;
}

/**
 * Main matcher function.
 * @param {string} jobDescription
 * @param {string[]} userSkills
 * @returns {{ matched: string[], missing: string[], suggestions: string[], score: number }}
 */
export function matchSkills(jobDescription, userSkills) {
  const jobTokens = extractJobSkills(jobDescription);

  // Which user skills appear in the JD?
  const matched = userSkills.filter(s => skillMatches(s, jobTokens));
  // Which JD skills is the user missing?  
  // We surface JD tokens that look like real tech skills and don't match any user skill.
  const missing = jobTokens
    .filter(jt => jt.length > 1 && !STOP_WORDS.has(jt))
    .filter(jt => !userSkills.some(us => skillMatches(us, [jt])))
    .slice(0, 20);   // cap at 20 for readability

  const score = userSkills.length > 0
    ? Math.round((matched.length / userSkills.length) * 100)
    : 0;

  const suggestions = missing.slice(0, 6).map(generateSuggestion);

  return { matched, missing, suggestions, score };
}

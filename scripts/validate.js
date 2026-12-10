// CI step: checks data.js before anything is deployed.
// Errors fail the pipeline (red ❌). Warnings show as yellow annotations but still deploy.
const fs = require('fs');
const path = require('path');
const loadData = require('./load-data');

const errors = [];
const warnings = [];
const inCI = process.env.GITHUB_ACTIONS === 'true';
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

let P;
try {
  P = loadData();
} catch (e) {
  console.log(`::error file=data.js::data.js has a syntax error -> ${e.message}`);
  console.log('Tip: check for a missing comma, quote or bracket near the line shown above.');
  process.exit(1);
}

// 1. Required fields
['github', 'name', 'role', 'about'].forEach((k) => {
  if (!P[k] || !String(P[k]).trim()) err(`"${k}" is empty`);
});
if (!P.contact || !P.contact.email) err('"contact.email" is empty');
else if (!/^\S+@\S+\.\S+$/.test(P.contact.email)) err(`"contact.email" is not a valid email: ${P.contact.email}`);

// 2. GitHub username must match the repo owner (catches copy-paste from a friend's repo)
if (P.github === 'YOUR_GITHUB_USERNAME') {
  err('Set "github" in data.js to your GitHub username');
} else if (!/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(P.github || '')) {
  err(`"github" doesn't look like a GitHub username: ${P.github}`);
} else if (inCI && process.env.GITHUB_REPOSITORY_OWNER &&
           P.github.toLowerCase() !== process.env.GITHUB_REPOSITORY_OWNER.toLowerCase()) {
  err(`"github" is "${P.github}" but this repo belongs to "${process.env.GITHUB_REPOSITORY_OWNER}"`);
}

// 3. Links must be full https URLs (or a file inside this repo for the resume)
const urlFields = [
  ['contact.linkedin', P.contact && P.contact.linkedin],
  ['contact.instagram', P.contact && P.contact.instagram],
  ['contact.youtube', P.contact && P.contact.youtube],
];
(P.projects || []).forEach((p, i) => {
  urlFields.push([`projects[${i + 1}].code`, p.code]);
  urlFields.push([`projects[${i + 1}].live`, p.live]);
});
(P.certifications || []).forEach((c, i) => urlFields.push([`certifications[${i + 1}].link`, c.link]));
urlFields.forEach(([name, val]) => {
  if (val && !/^https:\/\/\S+$/.test(val)) err(`${name} must start with https:// (got "${val}")`);
});

const resume = P.contact && P.contact.resume;
if (resume && !/^https:\/\//.test(resume)) {
  if (!fs.existsSync(path.join(__dirname, '..', resume))) err(`contact.resume points to "${resume}" but that file is not in the repo`);
}

// 4. Status values
const OK = ['completed', 'in-progress', 'upcoming'];
(P.modules || []).forEach((m) => {
  if (!OK.includes(m.status)) err(`Module ${m.id} status "${m.status}" must be one of: ${OK.join(', ')}`);
});
(P.projects || []).forEach((p, i) => {
  if (!p.title) err(`projects[${i + 1}] has no title`);
  if (!OK.includes(p.status)) err(`Project "${p.title}" status "${p.status}" must be one of: ${OK.join(', ')}`);
  if (p.status === 'completed' && !p.code) warn(`Project "${p.title}" is completed but has no "code" link. Recruiters will look for it.`);
});

// 5. Progress numbers
const pr = P.progress || {};
if ((pr.practicalsDone || 0) > (pr.practicalsTotal || 36)) err('progress.practicalsDone is bigger than practicalsTotal');
if ((pr.mockInterviewsDone || 0) > (pr.mockInterviewsTotal || 8)) err('progress.mockInterviewsDone is bigger than mockInterviewsTotal');

// 6. Leftover template text
if (P.name === 'Your Full Name') err('Set "name" in data.js to your real name');
if (P.contact && P.contact.email === 'you@example.com') warn('contact.email is still the example address');
if (!P.contact || !P.contact.linkedin) warn('No LinkedIn link yet. Recruiters check it first.');
if (!resume) warn('No resume yet. Upload assets/resume.pdf and set contact.resume');

// ---------- report ----------
const ann = (type, m) => console.log(inCI ? `::${type} file=data.js::${m}` : `${type.toUpperCase()}: ${m}`);
warnings.forEach((m) => ann('warning', m));
errors.forEach((m) => ann('error', m));

console.log(`\nChecked data.js for ${P.name}: ${(P.modules || []).length} modules, ${(P.projects || []).length} projects`);
if (errors.length) {
  console.log(`❌ ${errors.length} error(s). Fix data.js and push again.`);
  process.exit(1);
}
console.log(`✅ data.js is valid${warnings.length ? ` (${warnings.length} warning(s))` : ''}`);

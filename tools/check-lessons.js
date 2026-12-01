#!/usr/bin/env node
/* Checks lessons/registry.js, every lesson file and lessons/_template.js without a browser.
 * Usage: node tools/check-lessons.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const errors = [];
const err = (where, msg) => errors.push(where + ': ' + msg);
const text = (t) => (typeof t === 'string' ? t : t && t.en);

// Activity types that js/activities.js actually implements.
const known = new Set();
fs.readFileSync(path.join(root, 'js/activities.js'), 'utf8')
  .replace(/\bA\.(\w+)\s*=\s*function/g, (_, name) => known.add(name));

// Runs a lesson file's source and returns the object passed to registerLesson().
function loadLesson(source, filename) {
  const found = [];
  const ctx = { registerLesson: (l) => found.push(l) };
  vm.createContext(ctx);
  vm.runInContext(source, ctx, { filename: filename });
  if (found.length !== 1) throw new Error('file must call registerLesson() exactly once');
  return found[0];
}

function checkActivity(a, aw) {
  if (!known.has(a.type)) { err(aw, 'unknown type'); return; }
  switch (a.type) {
    case 'prompt':
    case 'errorClinic':
    case 'wordRecap':
    case 'feedback':
      if (!text(a.text)) err(aw, 'text missing');
      break;
    case 'emojiGuess':
      if (!(a.items || []).length) err(aw, 'items missing');
      (a.items || []).forEach((it, i) => { if (!it.emoji || !it.answer) err(aw, 'item ' + (i + 1) + ' needs emoji + answer'); });
      break;
    case 'flashcards':
      if (!(a.words || []).length) err(aw, 'words missing');
      (a.words || []).forEach((w, i) => { if (!w.emoji || !w.word || !w.example) err(aw, 'word ' + (i + 1) + ' needs emoji, word, example'); });
      break;
    case 'quiz':
      (a.questions || []).forEach((q, i) => {
        if (!/_{2,}/.test(text(q.q) || '')) err(aw, 'question ' + (i + 1) + ' needs a ___ blank');
        if (!Array.isArray(q.options) || q.answer == null || !q.options[q.answer]) err(aw, 'question ' + (i + 1) + ' has a bad answer index');
      });
      break;
    case 'dialogue': {
      const names = Object.keys(a.speakers || {});
      if (!(a.lines || []).length) err(aw, 'lines missing');
      (a.lines || []).forEach((ln, i) => { if (names.indexOf(ln.who) === -1) err(aw, 'line ' + (i + 1) + ' speaker "' + ln.who + '" not in speakers'); });
      break;
    }
    case 'questionDeck':
      if (!(a.cards || []).length) err(aw, 'cards missing');
      (a.cards || []).forEach((c, i) => {
        if (!text(c.q)) err(aw, 'card ' + (i + 1) + ' has no question');
        if ([1, 2].indexOf(c.level) === -1) err(aw, 'card ' + (i + 1) + ' level must be 1 or 2');
      });
      break;
    case 'bingo': {
      const n = (a.squares || []).length;
      if (!n || Math.sqrt(n) % 1 !== 0) err(aw, 'squares must be a square number (4, 9, 16…), got ' + n);
      (a.squares || []).forEach((sq, i) => { if (!text(sq.text) || !sq.ask) err(aw, 'square ' + (i + 1) + ' needs text + ask'); });
      break;
    }
    case 'wouldYouRather':
      (a.items || []).forEach((it, i) => { if (!it.a || !it.b || !it.a.en || !it.b.en) err(aw, 'item ' + (i + 1) + ' needs a.en and b.en'); });
      break;
    default:
      break;
  }
}

function checkLesson(L, where) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(L.date || '')) err(where, 'date must be YYYY-MM-DD');
  if (!Array.isArray(L.objectives) || !L.objectives.length) err(where, 'objectives missing');
  if (!Array.isArray(L.sections) || !L.sections.length) { err(where, 'sections missing'); return 0; }
  let total = 0;
  L.sections.forEach((s, si) => {
    const sw = where + ' › section ' + (si + 1);
    ['icon', 'short', 'title', 'minutes'].forEach((k) => { if (s[k] == null) err(sw, 'missing ' + k); });
    total += s.minutes || 0;
    if (!Array.isArray(s.activities) || !s.activities.length) { err(sw, 'no activities'); return; }
    s.activities.forEach((a, ai) => checkActivity(a, sw + ' › activity ' + (ai + 1) + ' (' + a.type + ')'));
  });
  if (total > 60) err(where, 'total minutes = ' + total + ' (max 60)');
  return total;
}

/* ---------- registry + lessons ---------- */
const regCtx = { window: {} };
vm.createContext(regCtx);
vm.runInContext(fs.readFileSync(path.join(root, 'lessons/registry.js'), 'utf8'), regCtx);
const registry = regCtx.window.LESSON_REGISTRY;
if (!Array.isArray(registry) || !registry.length) err('registry', 'LESSON_REGISTRY is empty');

const seen = { id: new Set(), number: new Set() };
(registry || []).forEach((entry) => {
  const where = entry.id || '(no id)';
  ['id', 'number', 'title', 'date', 'emoji', 'file'].forEach((k) => { if (entry[k] == null) err(where, 'registry entry missing ' + k); });
  ['id', 'number'].forEach((k) => {
    if (seen[k].has(entry[k])) err(where, 'duplicate ' + k + ' in registry: ' + entry[k]);
    seen[k].add(entry[k]);
  });
  const rel = (entry.file || '').split('?')[0];
  const file = path.join(root, rel);
  if (!fs.existsSync(file)) { err(where, 'file not found: ' + rel); return; }

  let L;
  try { L = loadLesson(fs.readFileSync(file, 'utf8'), rel); } catch (e) { err(where, e.message); return; }
  ['id', 'number', 'title', 'date'].forEach((k) => {
    if (L[k] !== entry[k]) err(where, k + ' in ' + rel + ' (' + L[k] + ') does not match registry (' + entry[k] + ')');
  });
  const total = checkLesson(L, where);
  console.log('• ' + entry.id + ': ' + L.sections.length + ' sections, ' + total + ' min');
});

/* ---------- template ---------- */
const tplPath = path.join(root, 'lessons/_template.js');
if (fs.existsSync(tplPath)) {
  const src = fs.readFileSync(tplPath, 'utf8')
    .replace(/__ID__/g, 'template').replace(/__NUMBER__/g, '0').replace(/__DATE__/g, '2000-01-01')
    .replace(/__TITLE_ES__/g, 'Plantilla').replace(/__TITLE__/g, 'Template').replace(/__EMOJI__/g, '📄');
  try {
    checkLesson(loadLesson(src, 'lessons/_template.js'), 'template');
    console.log('• _template.js: OK');
  } catch (e) { err('template', e.message); }
}

/* ---------- asset version is the same everywhere ---------- */
const versions = new Set();
['index.html', 'lesson.html', 'lessons/registry.js'].forEach((f) => {
  (fs.readFileSync(path.join(root, f), 'utf8').match(/\?v=\d+/g) || []).forEach((v) => versions.add(v));
});
if (versions.size > 1) err('version', 'mixed asset versions: ' + [...versions].join(', ') + ' (run: node tools/bump-version.js)');

if (errors.length) {
  console.error('\n✗ ' + errors.length + ' problem(s):');
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}
console.log('✓ All lessons OK (' + known.size + ' activity types, assets ' + [...versions][0] + ')');

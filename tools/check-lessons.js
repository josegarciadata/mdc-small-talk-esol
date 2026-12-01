#!/usr/bin/env node
/* Checks lessons/registry.js and every lesson file without a browser.
 * Usage: node tools/check-lessons.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const errors = [];
const err = (where, msg) => errors.push(where + ': ' + msg);

// Activity types that js/activities.js actually implements.
const activitiesSrc = fs.readFileSync(path.join(root, 'js/activities.js'), 'utf8');
const known = new Set();
activitiesSrc.replace(/\bA\.(\w+)\s*=\s*function/g, (_, name) => known.add(name));

const ctx = { window: {}, lessons: [] };
ctx.registerLesson = (l) => ctx.lessons.push(l);
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'lessons/registry.js'), 'utf8'), ctx);
const registry = ctx.window.LESSON_REGISTRY;
if (!Array.isArray(registry) || !registry.length) err('registry', 'LESSON_REGISTRY is empty');

const text = (t) => (typeof t === 'string' ? t : t && t.en);

(registry || []).forEach((entry) => {
  const where = entry.id || '(no id)';
  ['id', 'number', 'title', 'date', 'emoji', 'file'].forEach((k) => { if (entry[k] == null) err(where, 'registry entry missing ' + k); });
  const file = path.join(root, (entry.file || '').split('?')[0]);
  if (!fs.existsSync(file)) { err(where, 'file not found: ' + entry.file); return; }

  ctx.lessons = [];
  try {
    vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: entry.file });
  } catch (e) { err(where, 'syntax/runtime error: ' + e.message); return; }
  if (ctx.lessons.length !== 1) { err(where, 'file must call registerLesson() exactly once'); return; }
  const L = ctx.lessons[0];

  if (L.id !== entry.id) err(where, 'lesson id "' + L.id + '" does not match registry id');
  if (L.date !== entry.date) err(where, 'lesson date does not match registry date');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(L.date || '')) err(where, 'date must be YYYY-MM-DD');
  if (!Array.isArray(L.objectives) || !L.objectives.length) err(where, 'objectives missing');
  if (!Array.isArray(L.sections) || !L.sections.length) { err(where, 'sections missing'); return; }

  let total = 0;
  let total45 = 0;
  L.sections.forEach((s, si) => {
    const sw = where + ' › section ' + (si + 1);
    ['icon', 'short', 'title', 'minutes', 'minutes45'].forEach((k) => { if (s[k] == null) err(sw, 'missing ' + k); });
    total += s.minutes || 0;
    total45 += s.minutes45 || 0;
    if (!Array.isArray(s.activities) || !s.activities.length) { err(sw, 'no activities'); return; }
    s.activities.forEach((a, ai) => {
      const aw = sw + ' › activity ' + (ai + 1) + ' (' + a.type + ')';
      if (!known.has(a.type)) { err(aw, 'unknown type'); return; }
      switch (a.type) {
        case 'prompt':
        case 'errorClinic':
        case 'wordRecap':
        case 'feedback':
          if (!text(a.text)) err(aw, 'text missing');
          break;
        case 'emojiGuess':
          (a.items || []).forEach((it, i) => { if (!it.emoji || !it.answer) err(aw, 'item ' + (i + 1) + ' needs emoji + answer'); });
          if (!(a.items || []).length) err(aw, 'items missing');
          break;
        case 'flashcards':
          (a.words || []).forEach((w, i) => { if (!w.emoji || !w.word || !w.example) err(aw, 'word ' + (i + 1) + ' needs emoji, word, example'); });
          if (!(a.words || []).length) err(aw, 'words missing');
          break;
        case 'quiz':
          (a.questions || []).forEach((q, i) => {
            if (!/_{2,}/.test(text(q.q) || '')) err(aw, 'question ' + (i + 1) + ' needs a ___ blank');
            if (!Array.isArray(q.options) || q.answer == null || !q.options[q.answer]) err(aw, 'question ' + (i + 1) + ' has a bad answer index');
          });
          break;
        case 'dialogue': {
          const names = Object.keys(a.speakers || {});
          (a.lines || []).forEach((ln, i) => { if (names.indexOf(ln.who) === -1) err(aw, 'line ' + (i + 1) + ' speaker "' + ln.who + '" not in speakers'); });
          if (!(a.lines || []).length) err(aw, 'lines missing');
          break;
        }
        case 'questionDeck':
          (a.cards || []).forEach((c, i) => {
            if (!text(c.q)) err(aw, 'card ' + (i + 1) + ' has no question');
            if ([1, 2].indexOf(c.level) === -1) err(aw, 'card ' + (i + 1) + ' level must be 1 or 2');
          });
          if (!(a.cards || []).length) err(aw, 'cards missing');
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
    });
  });

  if (total < 45 || total > 60) err(where, 'total minutes = ' + total + ' (expected 45–60)');
  console.log('• ' + entry.id + ': ' + L.sections.length + ' sections, ' + total + ' min (45-min plan: ' + total45 + ' min)');
});

if (errors.length) {
  console.error('\n✗ ' + errors.length + ' problem(s):');
  errors.forEach((e) => console.error('  - ' + e));
  process.exit(1);
}
console.log('✓ All lessons OK (' + [...known].length + ' activity types available)');

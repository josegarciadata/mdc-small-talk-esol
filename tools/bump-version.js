#!/usr/bin/env node
/* Raises the ?v=N number on every CSS/JS/lesson reference so phones download
 * the new files instead of using an old cached copy.
 * Run it before publishing any change.  Usage: node tools/bump-version.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const files = ['index.html', 'lesson.html', 'lessons/registry.js'];

let current = 0;
files.forEach((f) => {
  const src = fs.readFileSync(path.join(root, f), 'utf8');
  (src.match(/\?v=(\d+)/g) || []).forEach((m) => { current = Math.max(current, parseInt(m.slice(3), 10)); });
});
const next = current + 1;

files.forEach((f) => {
  const p = path.join(root, f);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/\?v=\d+/g, '?v=' + next));
});
console.log('Asset version: v=' + current + ' → v=' + next);

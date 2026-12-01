#!/usr/bin/env node
/* Creates a new class from lessons/_template.js and adds it to lessons/registry.js.
 *
 * Usage:
 *   node tools/new-lesson.js <number> <slug> <YYYY-MM-DD> "<Title>" "<Título>" <emoji>
 * Example:
 *   node tools/new-lesson.js 2 food-restaurants 2026-12-08 "Food & Restaurants" "Comida y restaurantes" 🍽️
 *
 * Then edit lessons/02-food-restaurants.js and run: node tools/check-lessons.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const [num, slug, date, title, titleEs, emoji] = process.argv.slice(2);

function fail(msg) {
  console.error('✗ ' + msg);
  console.error('Usage: node tools/new-lesson.js <number> <slug> <YYYY-MM-DD> "<Title>" "<Título>" <emoji>');
  process.exit(1);
}
if (!num || !/^\d+$/.test(num)) fail('number must be a whole number');
if (!slug || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail('slug must be lowercase-words-with-dashes');
if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) fail('date must be YYYY-MM-DD');
if (!title || !titleEs || !emoji) fail('title, Spanish title and emoji are required');

const n = parseInt(num, 10);
const fileRel = 'lessons/' + String(n).padStart(2, '0') + '-' + slug + '.js';
const filePath = path.join(root, fileRel);
if (fs.existsSync(filePath)) fail(fileRel + ' already exists');

const regPath = path.join(root, 'lessons/registry.js');
const reg = fs.readFileSync(regPath, 'utf8');
if (reg.indexOf("id: '" + slug + "'") !== -1) fail('id "' + slug + '" is already in registry.js');
if (new RegExp('number:\\s*' + n + '\\b').test(reg)) fail('class number ' + n + ' is already in registry.js');

const q = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, '\\\'');
const tpl = fs.readFileSync(path.join(root, 'lessons/_template.js'), 'utf8');
const body = tpl.slice(tpl.indexOf('registerLesson('))
  .replace(/__ID__/g, slug).replace(/__NUMBER__/g, String(n)).replace(/__DATE__/g, date)
  .replace(/__TITLE_ES__/g, q(titleEs)).replace(/__TITLE__/g, q(title)).replace(/__EMOJI__/g, emoji);
const header = '/* Class ' + n + ' — ' + title + ' · ' + date + '\n' +
  ' * Built from lessons/_template.js (see that file for every activity type). Delete the blocks you don\'t use.\n */\n';
fs.writeFileSync(filePath, header + body);

const version = (reg.match(/\?v=\d+/) || ['?v=1'])[0];
const entry = [
  '  {',
  "    id: '" + slug + "',",
  '    number: ' + n + ',',
  "    title: '" + q(title) + "',",
  "    titleEs: '" + q(titleEs) + "',",
  "    date: '" + date + "',",
  "    emoji: '" + emoji + "',",
  "    file: '" + fileRel + version + "'",
  '  }'
].join('\n');
const end = reg.lastIndexOf('];');
const updated = reg.slice(0, end).replace(/\s*$/, '') + ',\n' + entry + '\n' + reg.slice(end);
fs.writeFileSync(regPath, updated);

console.log('✓ Created ' + fileRel + ' and added it to lessons/registry.js');
console.log('  Next: edit the file, then run  node tools/check-lessons.js');

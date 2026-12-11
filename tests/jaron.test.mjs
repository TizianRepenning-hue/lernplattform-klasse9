import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const css = await readFile(new URL('../lernwerk.css', import.meta.url), 'utf8');
const knowledgeSource = await readFile(new URL('../jaron-knowledge.js', import.meta.url), 'utf8');

const start = html.indexOf('function jaronCalculate(raw){');
const end = html.indexOf('\nfunction jaronReply(raw){', start);
assert.ok(start >= 0 && end > start, 'jaronCalculate must exist in index.html');
const calculate = vm.runInNewContext('(' + html.slice(start, end) + ')');

test('Taschenrechner beachtet Punkt-vor-Strich', () => {
  assert.equal(calculate('2 + 3 * 4').result, 14);
});

test('Taschenrechner verarbeitet Klammern und negative Zahlen', () => {
  assert.equal(calculate('(8 - 3) * -2').result, -10);
});

test('Taschenrechner akzeptiert das deutsche Minuszeichen', () => {
  assert.equal(calculate('9 − 4').result, 5);
});

test('Taschenrechner akzeptiert Dezimalkommas', () => {
  assert.equal(calculate('1,5 + 2,25').result, 3.75);
});

test('Taschenrechner weist Division durch null und ungültige Eingaben ab', () => {
  assert.equal(calculate('4 / 0'), null);
  assert.equal(calculate('alert(1)'), null);
});

test('Jaron-Wissensbibliothek lädt und erkennt Fachgebiete', () => {
  const context = { window: {} };
  vm.runInNewContext(knowledgeSource, context);
  const api = context.window.JARON_KNOWLEDGE;
  assert.ok(api && Array.isArray(api.items));
  assert.ok(api.items.length >= 200, 'expected at least 200 curated learning items');
  assert.equal(api.detectSubject('Biologie: Fotosynthese'), 'Biologie');
  assert.ok(api.search('Punkt vor Strich', 7));
});

test('Jaron-Menü bietet einen größeren Chat und entfernt den doppelten Titel', () => {
  assert.match(css, /max-height:68vh;min-height:380px/);
  assert.doesNotMatch(html, /Jaron – dein Lerncoach/);
  assert.match(html, /id="jaronForm"/);
  assert.match(html, /event\.preventDefault\(\)/);
});

test('Chatverlauf bewahrt mehr Nachrichten und rendert neue Prüfantworten', () => {
  assert.match(html, /content:response\}\]\.slice\(-40\);\s*renderJaronChat\(\)/);
  assert.match(html, /content:answer\}\]\.slice\(-40\)/);
});

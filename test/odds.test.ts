import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { Fraction, ONE } from '../src/fraction.ts';
import { parseOdds, toAmericanOdds } from '../src/odds.ts';

test('Dezimal-, Bruch- und US-Quoten ergeben denselben exakten Faktor', () => {
  for (const input of ['2,50', '2.5', '3/2', '+150']) {
    const odds = parseOdds(input);
    assert.deepEqual(odds, new Fraction(5n, 2n));
    assert.deepEqual(toAmericanOdds(odds), new Fraction(150n));
    assert.deepEqual(ONE.divide(odds), new Fraction(2n, 5n));
  }
  const favorite = parseOdds('−120');
  assert.deepEqual(favorite, new Fraction(11n, 6n));
  assert.deepEqual(toAmericanOdds(favorite), new Fraction(-120n));
  assert.deepEqual(parseOdds('EVS'), new Fraction(2n));
  assert.deepEqual(toAmericanOdds(parseOdds('-100')), new Fraction(100n));
});

test('Ungültige Quoten werden abgewiesen', () => {
  for (const input of ['1,00', '-99', '+0', '3/0', '0/3', '2,5.1', '1e2', '1000001']) {
    assert.equal(parseOdds(input), null, input);
  }
});

test('Die Kommandozeile zeigt die vier Werte und meldet Eingabefehler', () => {
  const cli = fileURLToPath(new URL('../cli.ts', import.meta.url));
  const valid = execFileSync(process.execPath, [cli, '3/2'], { encoding: 'utf8' });
  assert.match(valid, /Dezimalquote\s+2,50/);
  assert.match(valid, /Bruchquote\s+3\/2/);
  assert.match(valid, /US-Quote\s+\+150/);
  assert.match(valid, /Wahrscheinlichkeit\s+40 %/);
  const invalid = spawnSync(process.execPath, [cli, '3/0'], { encoding: 'utf8' });
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /Bitte gib eine Dezimalquote/);
});

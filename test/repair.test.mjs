import test from 'node:test';
import assert from 'node:assert/strict';
import { repair } from '../src/lib/repair.mjs';

test('a lost decimal comma in the pay is put back', () => {
  const p = (pay) => repair({ pay: { interval: 'monthly', ...pay } }).pay;
  const a = p({ min_salary: 14182, max_salary: 146402, by_year: { 1: 136826, 2: 14182, 3: 146402 } });
  assert.deepEqual([a.min_salary, a.max_salary, a.by_year[2]].map(Math.round), [1368, 1464, 1418]);
  assert.deepEqual([1100, 3300, null].map((v) => p({ min_salary: 1100, max_salary: v }).max_salary), [1100, 3300, null]);
  assert.equal(repair({ pay: null }).pay, null);
});

test('mail addresses in the ads are not shown', () => {
  const o = repair({ title: 'Koch', description: 'Schreib an eva.muster@firma-x.co.de. Danke', benefits: null });
  assert.equal(o.description, 'Schreib an [E-Mail]. Danke');
  assert.equal(o.benefits, null);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { ended } from '../src/lib/ended.mjs';

test('only offers that have ended are kept', () => {
  const is = (o) => ended(o, new Date(2026, 11, 28));
  for (const o of [{ application_deadline: '2026-12-27' }, { application_deadline: '30.11.2026' }, { application_deadline: 'Abgelaufen' }, { removed: true },
    { start_date: '2026-09-01' }, { application_deadline: '2026-10-31T23:59:59+01:00', start_date: '2027-08-01' }]) assert.equal(is(o), true, JSON.stringify(o));
  for (const o of [{}, { application_deadline: '2026-12-28' }, { application_deadline: '2027-01-31', start_date: '2026-09-01', removed: true }, { start_date: '2027-08-01' },
    { application_deadline: 'Laufend', start_date: '2026-09-01' }, { start_date: 'Ab sofort' }, { start_date: '2026-12' }]) assert.equal(is(o), false, JSON.stringify(o));
});

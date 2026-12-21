import test from 'node:test';
import assert from 'node:assert/strict';
import { applyUsage, rolloverMonth, summarizeBilling } from '../src/calculator.js';

test('applyUsage deducts credits when balance is sufficient', () => {
  const account = { credits: 100, overageCost: 0 };
  const result = applyUsage(account, 35);

  assert.deepEqual(result, { credits: 65, overageCost: 0 });
});

test('rolloverMonth carries unused credits when total stays below cap', () => {
  const account = { credits: 10, overageCost: 0 };
  const result = rolloverMonth(account, 20, 50);

  assert.deepEqual(result, { credits: 30, overageCost: 0 });
});

test('summarizeBilling totals active monthly and annual subscription costs', () => {
  const subs = [
    { name: 'Google AI Ultra', monthlyUsd: 249.99, active: true },
    { name: 'Cloud Storage', monthlyUsd: 9.99, active: true },
  ];

  const summary = summarizeBilling(subs);
  assert.deepEqual(summary, {
    activeCount: 2,
    totalMonthlyUsd: 259.98,
    totalAnnualUsd: 3119.76,
  });
});

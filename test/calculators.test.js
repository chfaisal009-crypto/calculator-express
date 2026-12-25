'use strict';
const test = require('node:test');
const assert = require('node:assert');
const cx = require('..');

test('every calculator runs with its defaults', () => {
  const all = cx.list();
  assert.ok(all.length >= 70, 'expected at least 70 calculators, got ' + all.length);
  assert.ok(all.some(c => c.id === 'scientific' && c.kind === 'expression'));
  for (const c of all) {
    if (c.kind !== 'form') continue;
    const r = cx.calculate(c.id);
    assert.ok(r.result.value && r.result.value !== '-', c.id + ' gave no result');
    assert.ok(c.url.startsWith('https://calculator.express/'), c.id + ' has no live URL');
  }
});

// Figures from the worked examples published on calculator.express.
const golden = [
  ['mortgage', { price: 400000, down: 20, years: 30, rate: 6.5, tax: 4800, ins: 1500, hoa: 0 }, '$2,547.62'],
  ['loan', { amount: 25000, rate: 7.5, years: 5, months: 0 }, '$500.95'],
  ['auto-loan', { price: 35000, down: 5000, trade: 0, tax: 7, rate: 6.9, months: 60 }, '$641.02'],
  ['amortization', { amount: 200000, rate: 6, years: 15 }, '$1,687.71'],
  ['compound-interest', { p: 10000, rate: 5, years: 10, n: '12' }, '$16,470.09'],
  ['investment', { p: 10000, monthly: 500, rate: 7, years: 20, n: '12' }, '$300,850.72'],
  ['interest-rate', { amount: 30000, years: 5, months: 0, pay: 600 }, '7.42%'],
  ['sales-tax', { mode: 'before', price: 100, rate: 8.25 }, '$108.25'],
  ['tip', { bill: 60, tip: 15, people: 2 }, '$69.00'],
  ['credit-card-payoff', { mode: 'pay', balance: 5000, apr: 22.9, months: 24 }, '$261.62'],
  ['savings-goal', { goal: 20000, have: 2000, rate: 4, years: 5 }, '$264.83'],
  ['roi', { cost: 10000, value: 13500, years: 3 }, '35%'],
  ['bmi', { units: 'metric', cm: 175, kg: 70 }, '22.9 kg/m²'],
  ['triangle', { mode: 'sss', a: 3, b: 4, c: 5 }, '6'],
  ['fraction', { n1: 1, d1: 2, op: '+', n2: 1, d2: 3 }, '5/6'],
  ['percentage', { mode: 'of', x: 15, y: 200 }, '30'],
  ['quadratic', { a: 1, b: -3, c: 2 }, 'x = 1 or x = 2'],
  ['lcm-gcf', { data: '12, 18, 24' }, '6'],
  ['roman-numeral', { value: '2026' }, 'MMXXVI'],
  ['subnet', { ip: '192.168.1.10', prefix: 24 }, '192.168.1.0/24'],
  ['age', { dob: '1990-01-01', on: '2027-01-01' }, '37 years, 0 months, 0 days'],
  ['date', { mode: 'diff', start: '2027-01-01', end: '2027-04-01' }, '90 days'],
  ['due-date', { method: '266', date: '2027-01-15' }, 'Fri, Oct 8, 2027'],
  ['concrete', { shape: 'slab', units: 'us', len: 10, wid: 10, thick: 4, qty: 1 }, '1.23 cubic yards']
];
for (const [id, inputs, expected] of golden) {
  test(id + ' matches the published worked example', () => {
    assert.strictEqual(cx.calculate(id, inputs).result.value, expected);
  });
}

test('inputs are validated', () => {
  assert.throws(() => cx.calculate('loan', { amount: -5 }), err => err instanceof cx.CalculatorError && err.field === 'amount');
  assert.throws(() => cx.calculate('mortgage', { down: 150 }), cx.CalculatorError);
  assert.throws(() => cx.calculate('bmi', { units: 'imperial' }), /must be one of/);
  assert.throws(() => cx.calculate('nope'), /Unknown calculator/);
  assert.throws(() => cx.calculate('scientific'), /evaluate/);
});

test('expressions and conversions', () => {
  assert.strictEqual(cx.evaluate('2+3×4'), 14);
  assert.strictEqual(cx.evaluate('sin(30)+cos(60)'), 1);
  assert.strictEqual(cx.evaluate('5!'), 120);
  assert.strictEqual(cx.convert('temp', 100, 'c', 'f'), 212);
  assert.strictEqual(cx.convert('length', 1, 'mi', 'km'), 1.609344);
});

test('currency and region options', () => {
  const uk = cx.createCalculator({ currency: 'GBP', locale: 'en-GB', region: 'GB' });
  assert.strictEqual(uk.calculate('tip', { bill: 60, tip: 15, people: 2 }).result.value, '£69.00');
  assert.strictEqual(uk.defaults('bmi').units, 'metric');
  assert.strictEqual(cx.defaults('bmi').units, 'us');
});

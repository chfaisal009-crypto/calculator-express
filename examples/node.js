// Run with: node examples/node.js
const { calculate, createCalculator } = require('..');

const mortgage = calculate('mortgage', { price: 400000, down: 20, years: 30, rate: 6.5 });
console.log(mortgage.result.label, mortgage.result.value);
for (const d of mortgage.details) console.log(' ', d.label, d.value);

// Pounds, UK formatting and metric defaults.
const uk = createCalculator({ currency: 'GBP', locale: 'en-GB', region: 'GB' });
console.log(uk.calculate('bmi', { cm: 180, kg: 82 }).result.value);
console.log(uk.calculate('fuel-cost', { dist: 250 }).result.value);

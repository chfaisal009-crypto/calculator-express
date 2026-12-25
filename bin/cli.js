#!/usr/bin/env node
'use strict';
const cx = require('..');

const args = process.argv.slice(2);
const help = `Usage:
  calculator-express list                       List every calculator
  calculator-express <id> --help                Show a calculator's inputs
  calculator-express <id> [--input value ...]   Run a calculator
  calculator-express eval "<expression>"        Evaluate an expression, e.g. "2^10 + sqrt(16)"
  calculator-express convert <category> <value> <from> <to>

Options:
  --currency GBP   Currency for money values (default USD)
  --locale en-GB   Number and date format (default en-US)
  --json           Print the full result as JSON

Examples:
  calculator-express mortgage --price 350000 --down 10 --rate 6.25 --years 25
  calculator-express bmi --units us --ft 5 --inch 10 --lb 170

Every calculator also runs in your browser at ${cx.site}`;

function parse(list) {
  const o = {}, rest = [];
  for (let i = 0; i < list.length; i++) {
    const a = list[i];
    if (a.startsWith('--')) {
      const eq = a.indexOf('='), k = eq > 0 ? a.slice(2, eq) : a.slice(2);
      if (eq > 0) o[k] = a.slice(eq + 1);
      else if (i + 1 < list.length && !list[i + 1].startsWith('--')) o[k] = list[++i];
      else o[k] = true;
    } else rest.push(a);
  }
  return { o, rest };
}

try {
  const { o, rest } = parse(args);
  const calc = cx.createCalculator({ currency: o.currency, locale: o.locale, region: o.region });
  const cmd = rest[0];
  if (!cmd || cmd === 'help' || (o.help && !cmd)) { console.log(help); process.exit(0); }
  if (cmd === 'list') {
    for (const cat of calc.categories) {
      console.log('\n' + cat.name);
      for (const c of calc.list().filter(c => c.category === cat.id)) console.log('  ' + c.id.padEnd(24) + c.title);
    }
    process.exit(0);
  }
  if (cmd === 'eval') { console.log(calc.evaluate(rest.slice(1).join(' '), { angle: o.rad ? 'rad' : 'deg' })); process.exit(0); }
  if (cmd === 'convert') { console.log(calc.convert(rest[1], rest[2], rest[3], rest[4])); process.exit(0); }
  const meta = calc.list().find(c => c.id === cmd);
  if (!meta) throw new cx.CalculatorError('Unknown calculator "' + cmd + '". Run "calculator-express list" to see every id.');
  if (o.help) {
    console.log(meta.title + ': ' + meta.description + '\n');
    for (const f of meta.inputs) {
      const extra = f.options ? ' [' + f.options.map(x => x.value).join('|') + ']' : f.unit ? ' (' + f.unit + ')' : '';
      console.log('  --' + f.id.padEnd(14) + f.label + extra + (f.type === 'rows' ? '' : '  default: ' + JSON.stringify(f.default)));
    }
    console.log('\nTry it in your browser: ' + meta.url);
    process.exit(0);
  }
  const inputs = {};
  for (const [k, v] of Object.entries(o)) if (!['currency', 'locale', 'region', 'json'].includes(k)) inputs[k] = v;
  for (const f of meta.inputs) if (f.type === 'rows' && typeof inputs[f.id] === 'string') inputs[f.id] = JSON.parse(inputs[f.id]);
  const r = calc.calculate(cmd, inputs);
  if (o.json) { console.log(JSON.stringify(r, null, 2)); process.exit(0); }
  console.log(r.result.label + ': ' + r.result.value);
  for (const d of r.details) console.log('  ' + d.label + ': ' + d.value);
  if (r.table) {
    const w = r.table.head.map((h, i) => Math.max(h.length, ...r.table.rows.map(row => String(row[i]).length)));
    console.log('\n  ' + r.table.head.map((h, i) => h.padEnd(w[i])).join('  '));
    for (const row of r.table.rows) console.log('  ' + row.map((c, i) => String(c).padEnd(w[i])).join('  '));
  }
  if (r.note) console.log('\n' + r.note);
} catch (err) {
  console.error(err instanceof cx.CalculatorError ? 'Error: ' + err.message : err);
  process.exit(1);
}

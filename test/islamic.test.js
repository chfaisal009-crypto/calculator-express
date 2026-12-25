'use strict';
// Expected answers here come from outside sources, not from this library.
const test = require('node:test');
const assert = require('node:assert');
const cx = require('..');

const detail = (r, label) => r.details.find(d => d.label === label).value;

/* ---------- inheritance ----------
 * Solved cases published at https://www.assabile.com/inheritance/examples
 * (majority Sunni rules). Shares are for each group of heirs.
 */
const none = { estate: 432000, spouse: 'none', wives: 1, sons: 0, daughters: 0, brothers: 0, sisters: 0, father: false, mother: false };
const W = { spouse: 'wife' }, H = { spouse: 'husband' };
const cases = [
  ['wife, son and daughter', { ...W, sons: 1, daughters: 1 }, { Wife: '1/8', Son: '7/12', Daughter: '7/24' }],
  ['wife, 2 sons and 2 daughters', { ...W, sons: 2, daughters: 2 }, { Wife: '1/8', Sons: '7/12', Daughters: '7/24' }],
  ['wife, 2 daughters and father', { ...W, daughters: 2, father: true }, { Wife: '1/8', Daughters: '2/3', Father: '5/24' }],
  ['wife, 3 daughters and a brother', { ...W, daughters: 3, brothers: 1 }, { Wife: '1/8', Daughters: '2/3', 'Full brother': '5/24' }],
  ['wife and 2 daughters (radd)', { ...W, daughters: 2 }, { Wife: '1/8', Daughters: '7/8' }],
  ['wife, daughter and brother', { ...W, daughters: 1, brothers: 1 }, { Wife: '1/8', Daughter: '1/2', 'Full brother': '3/8' }],
  ['wife, son and mother', { ...W, sons: 1, mother: true }, { Wife: '1/8', Son: '17/24', Mother: '1/6' }],
  ['wife, son, father and mother', { ...W, sons: 1, father: true, mother: true }, { Wife: '1/8', Son: '13/24', Father: '1/6', Mother: '1/6' }],
  ['2 wives, 3 sons and 2 daughters', { ...W, wives: 2, sons: 3, daughters: 2 }, { Wives: '1/8', Sons: '21/32', Daughters: '7/32' }],
  ['wife, daughter, mother and brother', { ...W, daughters: 1, mother: true, brothers: 1 }, { Wife: '1/8', Daughter: '1/2', Mother: '1/6', 'Full brother': '5/24' }],
  ['husband, son and daughter', { ...H, sons: 1, daughters: 1 }, { Husband: '1/4', Son: '1/2', Daughter: '1/4' }],
  ['husband, 2 daughters and brother', { ...H, daughters: 2, brothers: 1 }, { Husband: '1/4', Daughters: '2/3', 'Full brother': '1/12' }],
  ['husband, daughter and father', { ...H, daughters: 1, father: true }, { Husband: '1/4', Daughter: '1/2', Father: '1/4' }],
  ['husband, mother and 2 brothers', { ...H, mother: true, brothers: 2 }, { Husband: '1/2', Mother: '1/6', 'Full brothers': '1/3' }],
  ['husband and sister', { ...H, sisters: 1 }, { Husband: '1/2', 'Full sister': '1/2' }],
  ['one son and 2 daughters', { sons: 1, daughters: 2 }, { Son: '1/2', Daughters: '1/2' }],
  ['2 sons and 3 daughters', { sons: 2, daughters: 3 }, { Sons: '4/7', Daughters: '3/7' }],
  ['3 daughters only (radd)', { daughters: 3 }, { Daughters: '1' }],
  ['only daughter (radd)', { daughters: 1 }, { Daughter: '1' }],
  ['daughter and sister', { daughters: 1, sisters: 1 }, { Daughter: '1/2', 'Full sister': '1/2' }],
  ['father and mother', { father: true, mother: true }, { Father: '2/3', Mother: '1/3' }],
  ['mother and 2 brothers', { mother: true, brothers: 2 }, { Mother: '1/6', 'Full brothers': '5/6' }],
  ['wife, 2 brothers and 2 sisters', { ...W, brothers: 2, sisters: 2 }, { Wife: '1/4', 'Full brothers': '1/2', 'Full sisters': '1/4' }],
  ['mother and full sister (radd)', { mother: true, sisters: 1 }, { Mother: '2/5', 'Full sister': '3/5' }],
  ['al-Umariyya with husband', { ...H, father: true, mother: true }, { Husband: '1/2', Father: '1/3', Mother: '1/6' }],
  ['al-Umariyya with wife', { ...W, father: true, mother: true }, { Wife: '1/4', Father: '1/2', Mother: '1/4' }],
  ['al-Minbariyya (awl to 27)', { ...W, daughters: 2, father: true, mother: true }, { Wife: '1/9', Daughters: '16/27', Father: '4/27', Mother: '4/27' }],
  ['al-Mubahala (awl to 8)', { ...H, mother: true, sisters: 1 }, { Husband: '3/8', Mother: '1/4', 'Full sister': '3/8' }],
  // https://al-islam.org, "Al-'Awl": the case decided by the Caliph Umar.
  ['husband and 2 sisters (awl to 7)', { ...H, sisters: 2 }, { Husband: '3/7', 'Full sisters': '4/7' }]
];
for (const [name, family, expected] of cases) {
  test('inheritance: ' + name, () => {
    const r = cx.calculate('inheritance', { ...none, ...family });
    const got = {};
    for (const row of r.table.rows) got[row[0].replace(/ \(\d+\)$/, '')] = row[1];
    assert.deepStrictEqual(got, expected);
    const paid = r.table.rows.reduce((s, row) => s + Number(row[2].replace(/[$,]/g, '')), 0);
    assert.ok(Math.abs(paid - 432000) < 0.05, 'the amounts add up to ' + paid);
  });
}

test('inheritance: amounts of al-Minbariyya', () => {
  // https://faraidhub.com/blog/awl-explained.html, example 2
  const r = cx.calculate('inheritance', { ...none, ...W, estate: 540000, daughters: 2, father: true, mother: true });
  const amount = {};
  for (const row of r.table.rows) amount[row[0]] = [row[2], row[3]];
  assert.deepStrictEqual(amount.Wife, ['$60,000.00', '-']);
  assert.deepStrictEqual(amount['Daughters (2)'], ['$320,000.00', '$160,000.00']);
  assert.deepStrictEqual(amount.Father, ['$80,000.00', '-']);
  assert.deepStrictEqual(amount.Mother, ['$80,000.00', '-']);
});

test('inheritance: debts come first and a bequest stops at one third', () => {
  const r = cx.calculate('inheritance', { ...none, estate: 100000, debts: 10000, will: 50000, sons: 1 });
  assert.strictEqual(detail(r, 'Bequest paid (capped at one third)'), '$30,000.00');
  assert.strictEqual(r.result.value, '$60,000.00');
});

test('inheritance: a son or father leaves nothing for brothers and sisters', () => {
  for (const heir of [{ sons: 1 }, { father: true }]) {
    const r = cx.calculate('inheritance', { ...none, ...heir, brothers: 2, sisters: 1 });
    assert.strictEqual(r.table.rows.length, 1);
    assert.strictEqual(r.table.rows[0][1], '1');
  }
});

/* ---------- zakat: worked by hand ---------- */
const prices = { goldPrice: 100, silverPrice: 1, goldG: 0, silverG: 0, invest: 0, business: 0, owed: 0, other: 0, debts: 0 };

test('zakat: 2.5% of net wealth above the nisab', () => {
  const r = cx.calculate('zakat', { ...prices, basis: 'silver', cash: 10000, invest: 5000, debts: 3000 });
  assert.strictEqual(detail(r, 'Net zakatable wealth'), '$12,000.00');
  assert.strictEqual(r.result.value, '$300.00');
});

test('zakat: nisab is 87.48 g of gold or 612.36 g of silver', () => {
  const due = (basis, cash) => cx.calculate('zakat', { ...prices, basis, cash }).result.value;
  assert.strictEqual(due('gold', 8747.99), '$0.00');
  assert.strictEqual(due('gold', 8748), '$218.70');
  assert.strictEqual(due('silver', 612.35), '$0.00');
  assert.strictEqual(due('silver', 612.36), '$15.31');
});

test('zakat: gold counts by its purity', () => {
  // 100 g of 18 carat holds 75 g of pure gold: 75 x $100 = $7,500, and 2.5% is $187.50
  const r = cx.calculate('zakat', { ...prices, basis: 'silver', cash: 0, goldG: 100, karat: '18' });
  assert.strictEqual(detail(r, 'Value of your gold'), '$7,500.00');
  assert.strictEqual(r.result.value, '$187.50');
});

test('zakat al-Fitr, fidya and kaffarah', () => {
  const v = (id, i) => cx.calculate(id, i).result.value;
  assert.strictEqual(v('zakat-al-fitr', { people: 5, mode: 'amount', per: 12 }), '$60.00');
  assert.strictEqual(v('zakat-al-fitr', { people: 4, mode: 'food', kg: 2, sa: 2.5 }), '$20.00');
  assert.strictEqual(v('fidya-kaffarah', { type: 'fidya', days: 30, meal: 5 }), '$150.00');
  assert.strictEqual(v('fidya-kaffarah', { type: 'kaffarah', days: 1, meal: 5 }), '$300.00');
  assert.strictEqual(v('fidya-kaffarah', { type: 'oath', oaths: 1, meal: 5 }), '$50.00');
});

/* ---------- Hijri dates ----------
 * R.H. van Gent, Utrecht University: principal days in the Umm al-Qura calendar
 * https://webspace.science.uu.nl/~gent0113/islam/ummalqura_principal.htm
 * Columns: 1 Muharram, 12 Rabi al-Awwal, 1 Ramadan, 1 Shawwal, 10 Dhu al-Hijjah.
 */
const columns = [[1, 1, 'Muharram'], [3, 12, 'Rabi al-Awwal'], [9, 1, 'Ramadan'], [10, 1, 'Shawwal'], [12, 10, 'Dhu al-Hijjah']];
const umm = `
1420 1999-04-17 1999-06-26 1999-12-09 2000-01-08 2000-03-16
1421 2000-04-06 2000-06-14 2000-11-27 2000-12-27 2001-03-05
1422 2001-03-26 2001-06-04 2001-11-16 2001-12-16 2002-02-22
1423 2002-03-15 2002-05-24 2002-11-06 2002-12-05 2003-02-11
1424 2003-03-04 2003-05-13 2003-10-26 2003-11-25 2004-02-01
1425 2004-02-21 2004-05-01 2004-10-15 2004-11-14 2005-01-21
1426 2005-02-10 2005-04-21 2005-10-04 2005-11-03 2006-01-10
1427 2006-01-31 2006-04-10 2006-09-24 2006-10-23 2006-12-31
1428 2007-01-20 2007-03-31 2007-09-13 2007-10-13 2007-12-20
1429 2008-01-10 2008-03-20 2008-09-01 2008-10-01 2008-12-08
1430 2008-12-29 2009-03-09 2009-08-22 2009-09-20 2009-11-27
1431 2009-12-18 2010-02-26 2010-08-11 2010-09-10 2010-11-16
1432 2010-12-07 2011-02-15 2011-08-01 2011-08-30 2011-11-06
1433 2011-11-26 2012-02-04 2012-07-20 2012-08-19 2012-10-26
1434 2012-11-15 2013-01-24 2013-07-09 2013-08-08 2013-10-15
1435 2013-11-04 2014-01-13 2014-06-28 2014-07-28 2014-10-04
1436 2014-10-25 2015-01-03 2015-06-18 2015-07-17 2015-09-23
1437 2015-10-14 2015-12-23 2016-06-06 2016-07-06 2016-09-11
1438 2016-10-02 2016-12-11 2017-05-27 2017-06-25 2017-09-01
1439 2017-09-21 2017-11-30 2018-05-16 2018-06-15 2018-08-21
1440 2018-09-11 2018-11-20 2019-05-06 2019-06-04 2019-08-11
1441 2019-08-31 2019-11-09 2020-04-24 2020-05-24 2020-07-31
1442 2020-08-20 2020-10-29 2021-04-13 2021-05-13 2021-07-20
1443 2021-08-09 2021-10-18 2022-04-02 2022-05-02 2022-07-09
1444 2022-07-30 2022-10-08 2023-03-23 2023-04-21 2023-06-28
1445 2023-07-19 2023-09-27 2024-03-11 2024-04-10 2024-06-16
1446 2024-07-07 2024-09-15 2025-03-01 2025-03-30 2025-06-06
1447 2025-06-26 2025-09-04 2026-02-18 2026-03-20 2026-05-27
1448 2026-06-16 2026-08-25 2027-02-08 2027-03-09 2027-05-16
1449 2027-06-06 2027-08-14 2028-01-28 2028-02-26 2028-05-05
1450 2028-05-25 2028-08-03 2029-01-16 2029-02-14 2029-04-24
`.trim().split('\n').map(l => l.trim().split(/\s+/));
const text = d => new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z'));

for (const [year, ...dates] of umm) {
  test('hijri: principal days of ' + year + ' AH, both ways', () => {
    dates.forEach((date, i) => {
      const [month, day, name] = columns[i];
      assert.strictEqual(cx.calculate('hijri', { mode: 'g2h', gdate: date }).result.value, `${day} ${name} ${year} AH`);
      assert.strictEqual(cx.calculate('hijri', { mode: 'h2g', hy: +year, hm: String(month), hd: day }).result.value, text(date));
    });
  });
}

test('hijri: a 29-day month has no day 30', () => {
  // Ramadan 1446 ran from 1 to 29 March 2025 in the table above.
  assert.throws(() => cx.calculate('hijri', { mode: 'h2g', hy: 1446, hm: '9', hd: 30 }), /only 29 days/);
});

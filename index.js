/*!
 * calculator-express v1.0.0
 * 72 calculators for money, health, math and everyday sums.
 * Live versions of every calculator: https://calculator.express
 * MIT License. Generated from the Calculator Express site source; edit there, not here.
 */
(function (global, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else if (typeof define === 'function' && define.amd) define([], factory);
  else global.CalculatorExpress = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var CATALOG = [{"id":"mortgage","title":"Mortgage Calculator","category":"financial","description":"Monthly payment with tax, insurance and HOA, plus a year-by-year payoff schedule.","url":"https://calculator.express/mortgage-calculator/"},{"id":"loan","title":"Loan Calculator","category":"financial","description":"Monthly payment, total repaid and total interest for any fixed-rate loan.","url":"https://calculator.express/loan-calculator/"},{"id":"auto-loan","title":"Auto Loan Calculator","category":"financial","description":"Car payment after down payment, trade-in and sales tax.","url":"https://calculator.express/auto-loan-calculator/"},{"id":"interest","title":"Interest Calculator","category":"financial","description":"Growth of a balance with regular monthly or yearly contributions.","url":"https://calculator.express/interest-calculator/"},{"id":"payment","title":"Payment Calculator","category":"financial","description":"Find the monthly payment for a fixed term, or how long a fixed payment takes to clear a debt.","url":"https://calculator.express/payment-calculator/"},{"id":"retirement","title":"Retirement Calculator","category":"financial","description":"Projected savings at retirement against what you will need, adjusted for inflation.","url":"https://calculator.express/retirement-calculator/"},{"id":"amortization","title":"Amortization Calculator","category":"financial","description":"Yearly breakdown of interest, principal and remaining balance on a loan.","url":"https://calculator.express/amortization-calculator/"},{"id":"investment","title":"Investment Calculator","category":"financial","description":"Future value of a lump sum plus monthly investing at an expected return.","url":"https://calculator.express/investment-calculator/"},{"id":"compound-interest","title":"Compound Interest Calculator","category":"financial","description":"Future value and effective annual rate for any compounding frequency.","url":"https://calculator.express/compound-interest-calculator/"},{"id":"salary","title":"Salary Calculator","category":"financial","description":"Convert pay between hourly, daily, weekly, monthly and yearly amounts.","url":"https://calculator.express/salary-calculator/"},{"id":"interest-rate","title":"Interest Rate Calculator","category":"financial","description":"Find the real yearly rate on a loan from its amount, term and monthly payment.","url":"https://calculator.express/interest-rate-calculator/"},{"id":"sales-tax","title":"Sales Tax Calculator","category":"financial","description":"Add sales tax to a price, or strip it out of a tax-inclusive total.","url":"https://calculator.express/sales-tax-calculator/"},{"id":"bmi","title":"BMI Calculator","category":"health","description":"Body mass index, weight category and the healthy weight range for your height.","url":"https://calculator.express/bmi-calculator/"},{"id":"calorie","title":"Calorie Calculator","category":"health","description":"Daily calories to maintain, lose or gain weight based on your body and activity.","url":"https://calculator.express/calorie-calculator/"},{"id":"body-fat","title":"Body Fat Calculator","category":"health","description":"Body fat percentage from tape measurements using the US Navy method.","url":"https://calculator.express/body-fat-calculator/"},{"id":"bmr","title":"BMR Calculator","category":"health","description":"Calories your body burns at rest, with daily needs by activity level.","url":"https://calculator.express/bmr-calculator/"},{"id":"ideal-weight","title":"Ideal Weight Calculator","category":"health","description":"Ideal weight by four established formulas, with the healthy BMI range.","url":"https://calculator.express/ideal-weight-calculator/"},{"id":"pace","title":"Pace Calculator","category":"health","description":"Running pace per kilometer and mile, speed, and projected race finish times.","url":"https://calculator.express/pace-calculator/"},{"id":"pregnancy","title":"Pregnancy Calculator","category":"health","description":"How many weeks pregnant you are, your trimester and key dates from your last period.","url":"https://calculator.express/pregnancy-calculator/"},{"id":"due-date","title":"Due Date Calculator","category":"health","description":"Estimated due date from your last period, conception date or IVF transfer.","url":"https://calculator.express/due-date-calculator/"},{"id":"scientific","title":"Scientific Calculator","category":"math","description":"Trigonometry, logs, powers, roots and factorials, by keypad or keyboard.","url":"https://calculator.express/scientific-calculator/"},{"id":"fraction","title":"Fraction Calculator","category":"math","description":"Add, subtract, multiply and divide fractions with simplified results.","url":"https://calculator.express/fraction-calculator/"},{"id":"percentage","title":"Percentage Calculator","category":"math","description":"Percent of a number, one number as a percent of another, and percent change.","url":"https://calculator.express/percentage-calculator/"},{"id":"random-number","title":"Random Number Generator","category":"math","description":"One or many random whole numbers or decimals in any range.","url":"https://calculator.express/random-number-generator/"},{"id":"triangle","title":"Triangle Calculator","category":"math","description":"Solve any triangle from three known values: sides, angles, area and more.","url":"https://calculator.express/triangle-calculator/"},{"id":"standard-deviation","title":"Standard Deviation Calculator","category":"math","description":"Standard deviation, variance, mean and median for a list of numbers.","url":"https://calculator.express/standard-deviation-calculator/"},{"id":"age","title":"Age Calculator","category":"everyday","description":"Exact age in years, months and days, plus the countdown to the next birthday.","url":"https://calculator.express/age-calculator/"},{"id":"date","title":"Date Calculator","category":"everyday","description":"Days between two dates, or the date a number of days, weeks or months away.","url":"https://calculator.express/date-calculator/"},{"id":"time","title":"Time Calculator","category":"everyday","description":"Add or subtract days, hours, minutes and seconds.","url":"https://calculator.express/time-calculator/"},{"id":"hours","title":"Hours Calculator","category":"everyday","description":"Hours worked between a start and end time, less breaks, with optional pay.","url":"https://calculator.express/hours-calculator/"},{"id":"gpa","title":"GPA Calculator","category":"everyday","description":"Grade point average from your courses, credits and letter grades.","url":"https://calculator.express/gpa-calculator/"},{"id":"grade","title":"Grade Calculator","category":"everyday","description":"Weighted course grade so far, and what you need on the rest to hit a target.","url":"https://calculator.express/grade-calculator/"},{"id":"concrete","title":"Concrete Calculator","category":"everyday","description":"Volume of concrete for slabs, footings and columns, with bag counts.","url":"https://calculator.express/concrete-calculator/"},{"id":"subnet","title":"Subnet Calculator","category":"everyday","description":"Network address, mask, broadcast and host range for an IPv4 subnet.","url":"https://calculator.express/subnet-calculator/"},{"id":"password","title":"Password Generator","category":"everyday","description":"Strong random passwords, made in your browser and never sent anywhere.","url":"https://calculator.express/password-generator/"},{"id":"conversion","title":"Conversion Calculator","category":"everyday","description":"Convert length, weight, temperature, area, volume, speed, time and data units.","url":"https://calculator.express/conversion-calculator/"},{"id":"zakat","title":"Zakat Calculator","category":"islamic","description":"Zakat due on cash, gold, silver, investments and business stock, checked against today's nisab.","url":"https://calculator.express/zakat-calculator/"},{"id":"zakat-al-fitr","title":"Zakat al-Fitr Calculator","category":"islamic","description":"Fitrana for your whole household, from a set amount per person or the price of a staple food.","url":"https://calculator.express/zakat-al-fitr-calculator/"},{"id":"fidya-kaffarah","title":"Fidya and Kaffarah Calculator","category":"islamic","description":"What to pay for missed or broken Ramadan fasts, or for a broken oath.","url":"https://calculator.express/fidya-kaffarah-calculator/"},{"id":"waqf","title":"Waqf Calculator","category":"islamic","description":"See how a waqf endowment grows and how much income it pays to good causes over the years.","url":"https://calculator.express/waqf-calculator/"},{"id":"inheritance","title":"Islamic Inheritance Calculator","category":"islamic","description":"Shares of an estate under the Quranic rules of mirath for spouses, children, parents and siblings.","url":"https://calculator.express/islamic-inheritance-calculator/"},{"id":"islamic-mortgage","title":"Islamic Mortgage Calculator","category":"islamic","description":"Monthly payment on a halal home purchase plan, split into rent and buying your share.","url":"https://calculator.express/islamic-mortgage-calculator/"},{"id":"hijri","title":"Hijri Date Converter","category":"islamic","description":"Convert Gregorian dates to the Islamic Hijri calendar and back, with the next Ramadan and Eid dates.","url":"https://calculator.express/hijri-date-converter/"},{"id":"tip","title":"Tip Calculator","category":"financial","description":"Tip amount, total bill and what each person pays when splitting.","url":"https://calculator.express/tip-calculator/"},{"id":"discount","title":"Discount Calculator","category":"financial","description":"Sale price and savings from a percent off, with stacked discounts and tax.","url":"https://calculator.express/discount-calculator/"},{"id":"vat","title":"VAT Calculator","category":"financial","description":"Add VAT to a net price or remove it from a gross price at any rate.","url":"https://calculator.express/vat-calculator/"},{"id":"inflation","title":"Inflation Calculator","category":"financial","description":"What an amount will cost in future, and what today's money will be worth, at a given inflation rate.","url":"https://calculator.express/inflation-calculator/"},{"id":"credit-card-payoff","title":"Credit Card Payoff Calculator","category":"financial","description":"How long a card balance takes to clear, or the payment needed to clear it by a date.","url":"https://calculator.express/credit-card-payoff-calculator/"},{"id":"savings-goal","title":"Savings Goal Calculator","category":"financial","description":"The monthly amount to save to reach a target by a set date, with interest.","url":"https://calculator.express/savings-goal-calculator/"},{"id":"roi","title":"ROI Calculator","category":"financial","description":"Return on investment as a percentage, with profit and annualized return.","url":"https://calculator.express/roi-calculator/"},{"id":"margin","title":"Margin Calculator","category":"financial","description":"Profit margin and markup from cost and price, or the price to charge for a target margin.","url":"https://calculator.express/margin-calculator/"},{"id":"tdee","title":"TDEE Calculator","category":"health","description":"Total daily energy expenditure from your size, age and activity level.","url":"https://calculator.express/tdee-calculator/"},{"id":"macro","title":"Macro Calculator","category":"health","description":"Daily protein, carbohydrate and fat targets in grams for your goal.","url":"https://calculator.express/macro-calculator/"},{"id":"ovulation","title":"Ovulation Calculator","category":"health","description":"Estimated ovulation day and fertile window from your last period and cycle length.","url":"https://calculator.express/ovulation-calculator/"},{"id":"water-intake","title":"Water Intake Calculator","category":"health","description":"How much water to drink each day for your weight, exercise and climate.","url":"https://calculator.express/water-intake-calculator/"},{"id":"heart-rate","title":"Heart Rate Zone Calculator","category":"health","description":"Maximum heart rate and five training zones using the Karvonen method.","url":"https://calculator.express/heart-rate-zone-calculator/"},{"id":"one-rep-max","title":"One Rep Max Calculator","category":"health","description":"Estimate your 1RM from a weight and reps, with a table of training percentages.","url":"https://calculator.express/one-rep-max-calculator/"},{"id":"sleep","title":"Sleep Calculator","category":"health","description":"Best times to go to bed or wake up, based on 90-minute sleep cycles.","url":"https://calculator.express/sleep-calculator/"},{"id":"average","title":"Average Calculator","category":"math","description":"Mean, median, mode and range for any list of numbers.","url":"https://calculator.express/average-calculator/"},{"id":"ratio","title":"Ratio Calculator","category":"math","description":"Simplify ratios, solve proportions and share an amount in a given ratio.","url":"https://calculator.express/ratio-calculator/"},{"id":"quadratic","title":"Quadratic Formula Calculator","category":"math","description":"Solve ax² + bx + c = 0 for real or complex roots, with discriminant and vertex.","url":"https://calculator.express/quadratic-formula-calculator/"},{"id":"circle","title":"Circle Calculator","category":"math","description":"Radius, diameter, circumference and area of a circle from any one of them.","url":"https://calculator.express/circle-calculator/"},{"id":"pythagorean","title":"Pythagorean Theorem Calculator","category":"math","description":"Find the hypotenuse or a missing leg of a right triangle, with area and angles.","url":"https://calculator.express/pythagorean-theorem-calculator/"},{"id":"lcm-gcf","title":"LCM and GCF Calculator","category":"math","description":"Least common multiple and greatest common factor of two or more numbers.","url":"https://calculator.express/lcm-and-gcf-calculator/"},{"id":"number-base","title":"Binary, Hex and Decimal Converter","category":"math","description":"Convert numbers between binary, octal, decimal and hexadecimal.","url":"https://calculator.express/binary-converter/"},{"id":"area","title":"Area Calculator","category":"math","description":"Area of a rectangle, triangle, circle, trapezoid, ellipse or parallelogram.","url":"https://calculator.express/area-calculator/"},{"id":"fuel-cost","title":"Fuel Cost Calculator","category":"everyday","description":"Fuel used and cost of a trip from distance, fuel economy and price.","url":"https://calculator.express/fuel-cost-calculator/"},{"id":"electricity-cost","title":"Electricity Cost Calculator","category":"everyday","description":"Running cost of an appliance per day, month and year from its wattage.","url":"https://calculator.express/electricity-cost-calculator/"},{"id":"square-footage","title":"Square Footage Calculator","category":"everyday","description":"Area of a room or plot in square feet, square meters, square yards and acres.","url":"https://calculator.express/square-footage-calculator/"},{"id":"paint","title":"Paint Calculator","category":"everyday","description":"How much paint a room needs, allowing for doors, windows and coats.","url":"https://calculator.express/paint-calculator/"},{"id":"word-counter","title":"Word Counter","category":"everyday","description":"Count words, characters, sentences and paragraphs, with reading and speaking time.","url":"https://calculator.express/word-counter/"},{"id":"roman-numeral","title":"Roman Numeral Converter","category":"everyday","description":"Convert numbers to Roman numerals and Roman numerals back to numbers.","url":"https://calculator.express/roman-numeral-converter/"}];
  var CATEGORIES = [{"id":"financial","name":"Financial"},{"id":"health","name":"Fitness and Health"},{"id":"math","name":"Math"},{"id":"everyday","name":"Everyday"},{"id":"islamic","name":"Islamic"}];
  var SITE = "https://calculator.express";

  function build(options) {
    options = options || {};
    var locale = options.locale || 'en-US';
    var root = { CXData: { lang: 'en', region: options.region || 'US', currency: options.currency || 'USD', i18n: null },
      navigator: { language: locale, languages: [locale] } };
    
  
    var CFG = root.CXData || {};
    var LANG = CFG.lang || 'en';
    var NAVL = (root.navigator && root.navigator.language) || '';
    var LOC = NAVL.slice(0, 2).toLowerCase() === LANG ? NAVL : ({ en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', ar: 'ar', pt: 'pt-BR', it: 'it-IT', nl: 'nl-NL', pl: 'pl-PL', tr: 'tr-TR', ru: 'ru-RU', id: 'id-ID', vi: 'vi-VN', ja: 'ja-JP', ko: 'ko-KR' }[LANG] || 'en-US');
    var NLOC = /^ar/.test(LOC) ? LOC + '-u-nu-latn' : LOC;
    var DICT = CFG.i18n || null;
    var calcs = {};
  
    /* ---------- translation: numbers are masked as # so one entry covers every value ---------- */
    var NUM_RE = /\d(?:[\d.,\u00A0\u202F ]*\d)?/g;
    function mask(s, nums) { return String(s).replace(NUM_RE, function (m) { if (nums) nums.push(m); return '#'; }); }
    /* "one|few|many" entries (Russian, Polish); fractions take the "few" form. */
    function pluralForm(forms, num) {
      var dec = (1.5).toLocaleString(NLOC).charAt(1), n = String(num || '0');
      if (n.indexOf(dec) >= 0) return forms[1];
      var c = 'many';
      try { c = new Intl.PluralRules(LOC).select(parseInt(n.replace(/\D/g, ''), 10)); } catch (e) { /* keep "many" */ }
      return forms[{ one: 0, few: 1 }[c] == null ? forms.length - 1 : { one: 0, few: 1 }[c]];
    }
    function T(s) {
      if (!DICT || s == null || s === '') return s;
      var nums = [], tr = DICT[mask(s, nums)], i = 0;
      if (tr != null && tr.indexOf('|') > 0) tr = pluralForm(tr.split('|'), nums[0]);
      return tr == null ? s : tr.replace(/#/g, function () { return i < nums.length ? nums[i++] : '#'; });
    }
    function V(x) { return Array.isArray(x) ? x.map(T).join((DICT && DICT.__listsep) || ', ') : T(x); }
    function tf(tpl, vars) { return T(tpl).replace(/\{([a-z])\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; }); }
  
    /* ---------- visitor country: currency and units ---------- */
    var TZ = { 'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US', 'America/Los_Angeles': 'US', 'America/Phoenix': 'US', 'America/Anchorage': 'US', 'America/Detroit': 'US', 'Pacific/Honolulu': 'US',
      'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Edmonton': 'CA', 'America/Winnipeg': 'CA', 'America/Halifax': 'CA', 'America/St_Johns': 'CA', 'America/Regina': 'CA',
      'America/Mexico_City': 'MX', 'America/Sao_Paulo': 'BR', 'America/Bogota': 'CO', 'America/Lima': 'PE', 'America/Santiago': 'CL',
      'Europe/London': 'GB', 'Europe/Dublin': 'IE', 'Europe/Paris': 'FR', 'Europe/Berlin': 'DE', 'Europe/Madrid': 'ES', 'Europe/Rome': 'IT', 'Europe/Amsterdam': 'NL', 'Europe/Brussels': 'BE', 'Europe/Vienna': 'AT', 'Europe/Zurich': 'CH',
      'Europe/Stockholm': 'SE', 'Europe/Oslo': 'NO', 'Europe/Copenhagen': 'DK', 'Europe/Helsinki': 'FI', 'Europe/Warsaw': 'PL', 'Europe/Lisbon': 'PT', 'Europe/Athens': 'GR', 'Europe/Prague': 'CZ', 'Europe/Budapest': 'HU', 'Europe/Bucharest': 'RO',
      'Europe/Istanbul': 'TR', 'Europe/Moscow': 'RU', 'Europe/Kyiv': 'UA', 'Europe/Kiev': 'UA',
      'Asia/Karachi': 'PK', 'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN', 'Asia/Dhaka': 'BD', 'Asia/Dubai': 'AE', 'Asia/Riyadh': 'SA', 'Asia/Qatar': 'QA', 'Asia/Kuwait': 'KW', 'Asia/Bahrain': 'BH', 'Asia/Muscat': 'OM',
      'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR', 'Asia/Shanghai': 'CN', 'Asia/Hong_Kong': 'HK', 'Asia/Singapore': 'SG', 'Asia/Kuala_Lumpur': 'MY', 'Asia/Jakarta': 'ID', 'Asia/Manila': 'PH', 'Asia/Bangkok': 'TH', 'Asia/Ho_Chi_Minh': 'VN', 'Asia/Saigon': 'VN',
      'Asia/Jerusalem': 'IL', 'Asia/Tehran': 'IR', 'Asia/Baghdad': 'IQ', 'Asia/Amman': 'JO', 'Asia/Beirut': 'LB', 'Asia/Colombo': 'LK', 'Asia/Kathmandu': 'NP',
      'Africa/Cairo': 'EG', 'Africa/Lagos': 'NG', 'Africa/Johannesburg': 'ZA', 'Africa/Nairobi': 'KE', 'Africa/Casablanca': 'MA', 'Africa/Algiers': 'DZ', 'Africa/Tunis': 'TN', 'Africa/Accra': 'GH', 'Pacific/Auckland': 'NZ' };
    var CURRENCY = { US: 'USD', CA: 'CAD', MX: 'MXN', BR: 'BRL', AR: 'ARS', CO: 'COP', PE: 'PEN', CL: 'CLP', GB: 'GBP', CH: 'CHF', SE: 'SEK', NO: 'NOK', DK: 'DKK', PL: 'PLN', CZ: 'CZK', HU: 'HUF', RO: 'RON', TR: 'TRY', RU: 'RUB', UA: 'UAH',
      PK: 'PKR', IN: 'INR', BD: 'BDT', AE: 'AED', SA: 'SAR', QA: 'QAR', KW: 'KWD', BH: 'BHD', OM: 'OMR', JP: 'JPY', KR: 'KRW', CN: 'CNY', HK: 'HKD', SG: 'SGD', MY: 'MYR', ID: 'IDR', PH: 'PHP', TH: 'THB', VN: 'VND',
      IL: 'ILS', IR: 'IRR', IQ: 'IQD', JO: 'JOD', LB: 'LBP', LK: 'LKR', NP: 'NPR', EG: 'EGP', NG: 'NGN', ZA: 'ZAR', KE: 'KES', MA: 'MAD', DZ: 'DZD', TN: 'TND', GH: 'GHS', AU: 'AUD', NZ: 'NZD' };
    ['IE', 'FR', 'DE', 'ES', 'IT', 'NL', 'BE', 'AT', 'FI', 'PT', 'GR', 'LU', 'SK', 'SI', 'EE', 'LV', 'LT', 'MT', 'CY', 'HR'].forEach(function (r) { CURRENCY[r] = 'EUR'; });
    var CODES = Object.keys(CURRENCY).map(function (r) { return CURRENCY[r]; }).filter(function (c, i, a) { return a.indexOf(c) === i; }).sort();
    function detectRegion() {
      try {
        var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
        if (TZ[tz]) return TZ[tz];
        if (/^Australia\//.test(tz)) return 'AU';
        if (/^America\/Argentina\//.test(tz)) return 'AR';
      } catch (e) { /* fall through to language */ }
      var nav = root.navigator, langs = nav ? (nav.languages && nav.languages.length ? nav.languages : [nav.language || '']) : [];
      for (var i = 0; i < langs.length; i++) { var m = /-([A-Z]{2})$/.exec(langs[i] || ''); if (m) return m[1]; }
      try { return new Intl.Locale(langs[0] || LOC).maximize().region || 'US'; } catch (e2) { return 'US'; }
    }
    var REGION = CFG.region || detectRegion();
    var US_UNITS = REGION === 'US' || REGION === 'LR' || REGION === 'MM';
    var curCode, curFmt, CUR;
    function setCurrency(code) {
      curCode = code; curFmt = null; CUR = code;
      if (/^[A-Z]{3}$/.test(code)) {
        try { curFmt = new Intl.NumberFormat(NLOC, { style: 'currency', currency: code, currencyDisplay: 'narrowSymbol' }); }
        catch (e) { try { curFmt = new Intl.NumberFormat(NLOC, { style: 'currency', currency: code }); } catch (e2) { curFmt = null; } }
        if (curFmt) { var part = curFmt.formatToParts(1).filter(function (p) { return p.type === 'currency'; })[0]; CUR = part ? part.value : code; }
      }
    }
    function storedCurrency() { try { return root.localStorage ? root.localStorage.getItem('cx_currency') : null; } catch (e) { return null; } }
    setCurrency(storedCurrency() || (CFG.currency && CFG.currency !== 'auto' ? CFG.currency : (CURRENCY[REGION] || 'USD')));
    function unitDefault() { return US_UNITS ? 'us' : 'metric'; }
  
    /* ---------- helpers ---------- */
    function nf(x, d) {
      if (!isFinite(x)) return '-';
      return x.toLocaleString(NLOC, { minimumFractionDigits: 0, maximumFractionDigits: d == null ? 2 : d });
    }
    function money(x) {
      if (!isFinite(x)) return '-';
      if (curFmt) return curFmt.format(x);
      return (x < 0 ? '-' : '') + CUR + Math.abs(x).toLocaleString(NLOC, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    function pct(x, d) { return nf(x, d == null ? 2 : d) + '%'; }
    function fail(m) { throw new Error(m); }
    function plural(n, w) { return nf(n, 0) + ' ' + w + (n === 1 ? '' : 's'); }
    function pmt(P, apr, n) {
      var r = apr / 1200;
      return r === 0 ? P / n : P * r / (1 - Math.pow(1 + r, -n));
    }
    function amort(P, apr, n) {
      var r = apr / 1200, p = pmt(P, apr, n), bal = P, rows = [], yi = 0, yp = 0;
      for (var m = 1; m <= n; m++) {
        var i = bal * r, pr = p - i;
        bal -= pr; yi += i; yp += pr;
        if (m % 12 === 0 || m === n) {
          rows.push([String(Math.ceil(m / 12)), money(yi), money(yp), money(Math.max(bal, 0))]);
          yi = 0; yp = 0;
        }
      }
      return { p: p, table: { head: ['Year', 'Interest', 'Principal', 'Balance'], rows: rows } };
    }
    function grow(P, monthly, annual, apr, years, n) {
      var rm = Math.pow(1 + apr / 100 / n, n / 12) - 1, bal = P, contrib = P, rows = [];
      var months = Math.round(years * 12);
      for (var m = 1; m <= months; m++) {
        bal *= 1 + rm; bal += monthly; contrib += monthly;
        if (m % 12 === 0) {
          bal += annual; contrib += annual;
          rows.push([String(m / 12), money(contrib), money(bal - contrib), money(bal)]);
        }
      }
      return {
        bal: bal, contrib: contrib, interest: bal - contrib,
        table: { head: ['Year', 'Total paid in', 'Interest earned', 'Balance'], rows: rows }
      };
    }
  
    /* dates (all UTC to avoid timezone drift) */
    function D(s) {
      var p = String(s || '').split('-');
      if (p.length !== 3) return null;
      var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
      return isNaN(d) ? null : d;
    }
    function today() { var n = new Date(); return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())); }
    function iso(d) { return d.toISOString().slice(0, 10); }
    function addDays(d, n) { return new Date(d.getTime() + n * 864e5); }
    function fd(d) {
      return d.toLocaleDateString(NLOC, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
    }
    function dayDiff(a, b) { return Math.round((b - a) / 864e5); }
    function ymd(a, b) {
      var y = b.getUTCFullYear() - a.getUTCFullYear(), m = b.getUTCMonth() - a.getUTCMonth(), d = b.getUTCDate() - a.getUTCDate();
      if (d < 0) { m--; d += new Date(Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), 0)).getUTCDate(); }
      if (m < 0) { y--; m += 12; }
      return { y: y, m: m, d: d };
    }
    function addYM(d, y, m) {
      var t = new Date(Date.UTC(d.getUTCFullYear() + y, d.getUTCMonth() + m, 1));
      var last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
      t.setUTCDate(Math.min(d.getUTCDate(), last));
      return t;
    }
    function ymdText(o) { return [plural(o.y, 'year'), plural(o.m, 'month'), plural(o.d, 'day')]; }
  
    var COMP = [['12', 'Monthly'], ['1', 'Annually'], ['2', 'Semi-annually'], ['4', 'Quarterly'], ['365', 'Daily']];
    var UNITS = { id: 'units', label: 'Units', type: 'select', value: unitDefault, options: [['metric', 'Metric (cm, kg)'], ['us', 'US (ft, lb)']] };
    var SEX = { id: 'sex', label: 'Sex', type: 'select', options: [['m', 'Male'], ['f', 'Female']] };
    function isUS(v) { return v.units === 'us'; }
    function isMetric(v) { return v.units !== 'us'; }
    function heightF(cm, ft, inch) {
      return [
        { id: 'cm', label: 'Height', value: cm, suf: 'cm', min: 1, show: isMetric },
        { id: 'ft', label: 'Height (feet)', value: ft, suf: 'ft', min: 1, show: isUS },
        { id: 'inch', label: 'Height (inches)', value: inch, suf: 'in', opt: true, show: isUS }
      ];
    }
    function weightF(kg, lb) {
      return [
        { id: 'kg', label: 'Weight', value: kg, suf: 'kg', min: 1, show: isMetric },
        { id: 'lb', label: 'Weight', value: lb, suf: 'lb', min: 1, show: isUS }
      ];
    }
    function hCm(v) { return isUS(v) ? (v.ft * 12 + (v.inch || 0)) * 2.54 : v.cm; }
    function wKg(v) { return isUS(v) ? v.lb * 0.45359237 : v.kg; }
    function wText(kg, v) { return isUS(v) ? nf(kg / 0.45359237, 1) + ' lb' : nf(kg, 1) + ' kg'; }
    var ACTIVITY = { id: 'act', label: 'Activity level', type: 'select', value: '1.55', options: [
      ['1.2', 'Sedentary: little or no exercise'], ['1.375', 'Light: exercise 1 to 3 days a week'],
      ['1.55', 'Moderate: exercise 3 to 5 days a week'], ['1.725', 'Active: exercise 6 to 7 days a week'],
      ['1.9', 'Very active: hard daily exercise or physical job']] };
    function mifflin(v) { return 10 * wKg(v) + 6.25 * hCm(v) - 5 * v.age + (v.sex === 'm' ? 5 : -161); }
  
    /* ---------- financial ---------- */
    calcs.mortgage = {
      fields: [
        { id: 'price', label: 'Home price', value: 400000, pre: 'cur', min: 1 },
        { id: 'down', label: 'Down payment', value: 20, suf: '%', min: 0, max: 100 },
        { id: 'years', label: 'Loan term', value: 30, suf: 'years', min: 1 },
        { id: 'rate', label: 'Interest rate', value: 6.5, suf: '%', min: 0 },
        { id: 'tax', label: 'Property tax per year', value: 4800, pre: 'cur', opt: true },
        { id: 'ins', label: 'Home insurance per year', value: 1500, pre: 'cur', opt: true },
        { id: 'hoa', label: 'HOA fee per month', value: 0, pre: 'cur', opt: true }
      ],
      compute: function (v) {
        var loan = v.price * (1 - v.down / 100), n = Math.round(v.years * 12);
        var a = amort(loan, v.rate, n), extra = (v.tax + v.ins) / 12 + v.hoa;
        return {
          primary: ['Monthly payment', money(a.p + extra)],
          items: [
            ['Principal and interest', money(a.p)], ['Tax, insurance and HOA', money(extra)],
            ['Loan amount', money(loan)], ['Down payment', money(v.price - loan)],
            ['Total interest', money(a.p * n - loan)], ['Total of ' + n + ' payments', money((a.p + extra) * n)]
          ],
          table: a.table
        };
      }
    };
  
    calcs.loan = {
      fields: [
        { id: 'amount', label: 'Loan amount', value: 25000, pre: 'cur', min: 1 },
        { id: 'rate', label: 'Interest rate', value: 7.5, suf: '%', min: 0 },
        { id: 'years', label: 'Term (years)', value: 5, suf: 'years', opt: true },
        { id: 'months', label: 'Term (extra months)', value: 0, suf: 'months', opt: true }
      ],
      compute: function (v) {
        var n = Math.round(v.years * 12 + v.months);
        if (n <= 0) fail('Enter a loan term of at least one month.');
        var p = pmt(v.amount, v.rate, n);
        return {
          primary: ['Monthly payment', money(p)],
          items: [['Total of ' + n + ' payments', money(p * n)], ['Total interest', money(p * n - v.amount)]]
        };
      }
    };
  
    calcs['auto-loan'] = {
      fields: [
        { id: 'price', label: 'Vehicle price', value: 35000, pre: 'cur', min: 1 },
        { id: 'down', label: 'Down payment', value: 5000, pre: 'cur', opt: true },
        { id: 'trade', label: 'Trade-in value', value: 0, pre: 'cur', opt: true },
        { id: 'tax', label: 'Sales tax', value: 7, suf: '%', opt: true },
        { id: 'rate', label: 'Interest rate', value: 6.9, suf: '%', min: 0 },
        { id: 'months', label: 'Loan term', value: 60, suf: 'months', min: 1 }
      ],
      compute: function (v) {
        var taxAmt = Math.max(v.price - v.trade, 0) * v.tax / 100;
        var loan = v.price + taxAmt - v.down - v.trade, n = Math.round(v.months);
        if (loan <= 0) fail('The down payment and trade-in cover the full price, so no loan is needed.');
        var p = pmt(loan, v.rate, n);
        return {
          primary: ['Monthly payment', money(p)],
          items: [
            ['Loan amount', money(loan)], ['Sales tax', money(taxAmt)],
            ['Total interest', money(p * n - loan)],
            ['Total cost (price, tax, interest)', money(v.price + taxAmt + p * n - loan)]
          ]
        };
      }
    };
  
    calcs.interest = {
      fields: [
        { id: 'p', label: 'Starting amount', value: 20000, pre: 'cur', min: 0 },
        { id: 'monthly', label: 'Monthly contribution', value: 200, pre: 'cur', opt: true },
        { id: 'annual', label: 'Annual contribution', value: 0, pre: 'cur', opt: true },
        { id: 'rate', label: 'Interest rate', value: 5, suf: '%', min: 0 },
        { id: 'years', label: 'Time', value: 10, suf: 'years', min: 1, max: 100 },
        { id: 'n', label: 'Compounding', type: 'select', options: COMP }
      ],
      compute: function (v) {
        var g = grow(v.p, v.monthly, v.annual, v.rate, v.years, +v.n);
        return {
          primary: ['Ending balance', money(g.bal)],
          items: [['Total paid in', money(g.contrib)], ['Total interest earned', money(g.interest)]],
          table: g.table
        };
      }
    };
  
    calcs.payment = {
      fields: [
        { id: 'mode', label: 'Solve for', type: 'select', options: [['term', 'Monthly payment (fixed term)'], ['pay', 'Time to pay off (fixed payment)']] },
        { id: 'amount', label: 'Loan amount', value: 20000, pre: 'cur', min: 1 },
        { id: 'rate', label: 'Interest rate', value: 6, suf: '%', min: 0 },
        { id: 'years', label: 'Loan term', value: 5, suf: 'years', min: 0.1, show: function (v) { return v.mode === 'term'; } },
        { id: 'pay', label: 'Monthly payment', value: 400, pre: 'cur', min: 0.01, show: function (v) { return v.mode === 'pay'; } }
      ],
      compute: function (v) {
        if (v.mode === 'term') {
          var n = Math.round(v.years * 12), p = pmt(v.amount, v.rate, n);
          return { primary: ['Monthly payment', money(p)],
            items: [['Total of ' + n + ' payments', money(p * n)], ['Total interest', money(p * n - v.amount)]] };
        }
        var r = v.rate / 1200;
        if (v.pay <= v.amount * r) fail(tf('That payment does not cover the monthly interest of {a}, so the loan would never be paid off.', { a: money(v.amount * r) }));
        var m = r === 0 ? v.amount / v.pay : -Math.log(1 - v.amount * r / v.pay) / Math.log(1 + r);
        var whole = Math.ceil(m - 1e-9);
        return {
          primary: ['Time to pay off', [plural(Math.floor(whole / 12), 'year'), plural(whole % 12, 'month')]],
          items: [['Number of payments', nf(whole, 0)], ['Total paid', money(v.pay * m)], ['Total interest', money(v.pay * m - v.amount)]]
        };
      }
    };
  
    calcs.retirement = {
      fields: [
        { id: 'age', label: 'Current age', value: 35, min: 0 },
        { id: 'ret', label: 'Retirement age', value: 67, min: 1 },
        { id: 'life', label: 'Life expectancy', value: 90, min: 1 },
        { id: 'saved', label: 'Current savings', value: 50000, pre: 'cur', opt: true },
        { id: 'monthly', label: 'Monthly contribution', value: 800, pre: 'cur', opt: true },
        { id: 'pre', label: 'Return before retirement', value: 7, suf: '%', min: 0 },
        { id: 'post', label: 'Return after retirement', value: 4, suf: '%', min: 0 },
        { id: 'infl', label: 'Inflation', value: 2.5, suf: '%', min: 0 },
        { id: 'income', label: "Yearly income needed (today's money)", value: 50000, pre: 'cur', min: 0 }
      ],
      compute: function (v) {
        if (v.ret <= v.age) fail('Retirement age must be greater than your current age.');
        if (v.life <= v.ret) fail('Life expectancy must be greater than retirement age.');
        var yrs = v.ret - v.age, N = v.life - v.ret;
        var bal = grow(v.saved, v.monthly, 0, v.pre, yrs, 12).bal;
        var first = v.income * Math.pow(1 + v.infl / 100, yrs);
        var g = (1 + v.post / 100) / (1 + v.infl / 100) - 1;
        var factor = Math.abs(g) < 1e-9 ? N : (1 - Math.pow(1 + g, -N)) / g * (1 + g);
        var need = first * factor, gap = bal - need;
        return {
          primary: ['Savings at retirement', money(bal)],
          items: [
            ['Savings needed at retirement', money(need)],
            [gap >= 0 ? 'Surplus' : 'Shortfall', money(Math.abs(gap))],
            ['Income needed in first retirement year', money(first)],
            ['Yearly income your savings can fund', money(bal / factor)]
          ],
          note: gap >= 0 ? 'On these assumptions your savings last to age ' + v.life + '.' : 'On these assumptions you would need to save more, retire later, or plan for a lower income.'
        };
      }
    };
  
    calcs.amortization = {
      fields: [
        { id: 'amount', label: 'Loan amount', value: 200000, pre: 'cur', min: 1 },
        { id: 'rate', label: 'Interest rate', value: 6, suf: '%', min: 0 },
        { id: 'years', label: 'Loan term', value: 15, suf: 'years', min: 1, max: 60 }
      ],
      compute: function (v) {
        var n = Math.round(v.years * 12), a = amort(v.amount, v.rate, n);
        return { primary: ['Monthly payment', money(a.p)],
          items: [['Total of ' + n + ' payments', money(a.p * n)], ['Total interest', money(a.p * n - v.amount)]],
          table: a.table };
      }
    };
  
    calcs.investment = {
      fields: [
        { id: 'p', label: 'Starting amount', value: 10000, pre: 'cur', min: 0 },
        { id: 'monthly', label: 'Monthly contribution', value: 500, pre: 'cur', opt: true },
        { id: 'rate', label: 'Expected yearly return', value: 7, suf: '%', min: 0 },
        { id: 'years', label: 'Time invested', value: 20, suf: 'years', min: 1, max: 100 },
        { id: 'n', label: 'Compounding', type: 'select', options: COMP }
      ],
      compute: function (v) {
        var g = grow(v.p, v.monthly, 0, v.rate, v.years, +v.n);
        return { primary: ['Value after ' + nf(v.years) + ' years', money(g.bal)],
          items: [['Total paid in', money(g.contrib)], ['Investment growth', money(g.interest)]],
          table: g.table };
      }
    };
  
    calcs['compound-interest'] = {
      fields: [
        { id: 'p', label: 'Principal', value: 10000, pre: 'cur', min: 0 },
        { id: 'rate', label: 'Annual interest rate', value: 5, suf: '%', min: 0 },
        { id: 'years', label: 'Time', value: 10, suf: 'years', min: 0 },
        { id: 'n', label: 'Compounding', type: 'select', options: COMP.concat([['c', 'Continuously']]) }
      ],
      compute: function (v) {
        var r = v.rate / 100, A, apy;
        if (v.n === 'c') { A = v.p * Math.exp(r * v.years); apy = Math.exp(r) - 1; }
        else { var n = +v.n; A = v.p * Math.pow(1 + r / n, n * v.years); apy = Math.pow(1 + r / n, n) - 1; }
        return { primary: ['Future value', money(A)],
          items: [['Interest earned', money(A - v.p)], ['Effective annual rate (APY)', pct(apy * 100, 3)]] };
      }
    };
  
    calcs.salary = {
      fields: [
        { id: 'amount', label: 'Pay amount', value: 30, pre: 'cur', min: 0 },
        { id: 'per', label: 'Per', type: 'select', options: [['hour', 'Hour'], ['day', 'Day'], ['week', 'Week'], ['month', 'Month'], ['year', 'Year']] },
        { id: 'hpw', label: 'Hours per week', value: 40, min: 1, max: 168 },
        { id: 'dpw', label: 'Days per week', value: 5, min: 1, max: 7 },
        { id: 'hol', label: 'Holidays per year', value: 10, opt: true },
        { id: 'vac', label: 'Vacation days per year', value: 15, opt: true }
      ],
      compute: function (v) {
        var hpd = v.hpw / v.dpw, days = 52 * v.dpw;
        var hourly = { hour: v.amount, day: v.amount / hpd, week: v.amount / v.hpw, month: v.amount * 12 / (52 * v.hpw), year: v.amount / (52 * v.hpw) }[v.per];
        var annual = hourly * v.hpw * 52, off = v.hol + v.vac;
        if (off >= days) fail('Days off cannot exceed working days in the year.');
        var k = (days - off) / days;
        var rows = [['Hourly', hourly], ['Daily', hourly * hpd], ['Weekly', annual / 52], ['Every two weeks', annual / 26],
          ['Twice a month', annual / 24], ['Monthly', annual / 12], ['Quarterly', annual / 4], ['Yearly', annual]]
          .map(function (r) { return [r[0], money(r[1]), money(r[1] * k)]; });
        return { primary: ['Yearly salary', money(annual)],
          items: [['Working days per year', nf(days, 0)], ['Paid days off', nf(off, 0)]],
          table: { head: ['Period', 'Unadjusted', 'Adjusted for days off'], rows: rows } };
      }
    };
  
    calcs['interest-rate'] = {
      fields: [
        { id: 'amount', label: 'Loan amount', value: 30000, pre: 'cur', min: 1 },
        { id: 'years', label: 'Term (years)', value: 5, suf: 'years', opt: true },
        { id: 'months', label: 'Term (extra months)', value: 0, suf: 'months', opt: true },
        { id: 'pay', label: 'Monthly payment', value: 600, pre: 'cur', min: 0.01 }
      ],
      compute: function (v) {
        var n = Math.round(v.years * 12 + v.months);
        if (n <= 0) fail('Enter a loan term of at least one month.');
        if (v.pay * n < v.amount) fail('The payments add up to less than the loan amount, so no positive interest rate fits.');
        var lo = 0, hi = 1000;
        for (var i = 0; i < 100; i++) { var mid = (lo + hi) / 2; if (pmt(v.amount, mid, n) > v.pay) hi = mid; else lo = mid; }
        var apr = (lo + hi) / 2;
        return { primary: ['Interest rate (APR)', pct(apr, 3)],
          items: [['Total of ' + n + ' payments', money(v.pay * n)], ['Total interest', money(v.pay * n - v.amount)]] };
      }
    };
  
    calcs['sales-tax'] = {
      fields: [
        { id: 'mode', label: 'Price entered is', type: 'select', options: [['before', 'Before tax'], ['after', 'After tax (tax included)']] },
        { id: 'price', label: 'Price', value: 100, pre: 'cur', min: 0 },
        { id: 'rate', label: 'Sales tax rate', value: 8.25, suf: '%', min: 0 }
      ],
      compute: function (v) {
        var before = v.mode === 'before' ? v.price : v.price / (1 + v.rate / 100);
        var tax = before * v.rate / 100;
        return { primary: v.mode === 'before' ? ['Price after tax', money(before + tax)] : ['Price before tax', money(before)],
          items: [['Before tax', money(before)], ['Sales tax', money(tax)], ['After tax', money(before + tax)]] };
      }
    };
  
    /* ---------- health ---------- */
    calcs.bmi = {
      fields: [UNITS].concat(heightF(175, 5, 9), weightF(70, 155)),
      compute: function (v) {
        var m = hCm(v) / 100, kg = wKg(v), bmi = kg / (m * m);
        var bands = [[16, 'Severe thinness'], [17, 'Moderate thinness'], [18.5, 'Mild thinness'], [25, 'Normal weight'],
          [30, 'Overweight'], [35, 'Obese class I'], [40, 'Obese class II'], [Infinity, 'Obese class III']];
        var cat = bands.filter(function (b) { return bmi < b[0]; })[0][1];
        return { primary: ['BMI', nf(bmi, 1) + ' kg/m²'],
          items: [['Category', cat], ['Healthy BMI range', '18.5 to 25 kg/m²'],
            ['Healthy weight for your height', wText(18.5 * m * m, v) + ' to ' + wText(25 * m * m, v)],
            ['Ponderal index', nf(kg / (m * m * m), 1) + ' kg/m³']],
          note: 'BMI is a screening measure for adults. It does not account for muscle mass, age or body composition.' };
      }
    };
  
    calcs.calorie = {
      fields: [{ id: 'age', label: 'Age', value: 30, suf: 'years', min: 15, max: 100 }, SEX, UNITS].concat(heightF(175, 5, 9), weightF(70, 155), [ACTIVITY]),
      compute: function (v) {
        var bmr = mifflin(v), tdee = bmr * +v.act, us = isUS(v);
        var goals = [['Maintain weight', 0], [us ? 'Mild loss (0.5 lb a week)' : 'Mild loss (0.25 kg a week)', -250],
          [us ? 'Weight loss (1 lb a week)' : 'Weight loss (0.5 kg a week)', -500],
          [us ? 'Fast loss (2 lb a week)' : 'Fast loss (1 kg a week)', -1000],
          [us ? 'Mild gain (0.5 lb a week)' : 'Mild gain (0.25 kg a week)', 250],
          [us ? 'Weight gain (1 lb a week)' : 'Weight gain (0.5 kg a week)', 500]];
        return { primary: ['Calories to maintain weight', nf(tdee, 0) + ' kcal/day'],
          items: [['Basal metabolic rate (BMR)', nf(bmr, 0) + ' kcal/day']],
          table: { head: ['Goal', 'Calories per day'], rows: goals.map(function (g) { return [g[0], nf(tdee + g[1], 0) + ' kcal']; }) },
          note: 'Estimated with the Mifflin-St Jeor equation. Very low intakes should be supervised by a doctor.' };
      }
    };
  
    function lenSuf(v) { return isUS(v) ? 'in' : 'cm'; }
    calcs['body-fat'] = {
      fields: [SEX, UNITS].concat(weightF(70, 155), heightF(175, 5, 9), [
        { id: 'neck', label: 'Neck', value: 38, suf: lenSuf, min: 1 },
        { id: 'waist', label: 'Waist', value: 85, suf: lenSuf, min: 1 },
        { id: 'hip', label: 'Hip', value: 95, suf: lenSuf, min: 1, show: function (v) { return v.sex === 'f'; } }
      ]),
      compute: function (v) {
        var k = isUS(v) ? 2.54 : 1, h = hCm(v), neck = v.neck * k, waist = v.waist * k, hip = (v.hip || 0) * k, bf;
        if (v.sex === 'm') {
          if (waist <= neck) fail('Waist must be larger than neck.');
          bf = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(h)) - 450;
        } else {
          if (waist + hip <= neck) fail('Waist plus hip must be larger than neck.');
          bf = 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.22100 * Math.log10(h)) - 450;
        }
        if (!isFinite(bf) || bf <= 0) fail('Those measurements do not give a valid result. Check the values and units.');
        var bands = v.sex === 'm' ? [[6, 'Essential fat'], [14, 'Athletes'], [18, 'Fitness'], [25, 'Average'], [Infinity, 'Obese']]
          : [[14, 'Essential fat'], [21, 'Athletes'], [25, 'Fitness'], [32, 'Average'], [Infinity, 'Obese']];
        var kg = wKg(v);
        return { primary: ['Body fat', pct(bf, 1)],
          items: [['Category', bands.filter(function (b) { return bf < b[0]; })[0][1]],
            ['Fat mass', wText(kg * bf / 100, v)], ['Lean mass', wText(kg * (1 - bf / 100), v)]],
          note: 'Uses the US Navy circumference method. Measure the waist at the navel for men and at the narrowest point for women.' };
      }
    };
  
    calcs.bmr = {
      fields: [{ id: 'age', label: 'Age', value: 30, suf: 'years', min: 15, max: 100 }, SEX, UNITS].concat(heightF(175, 5, 9), weightF(70, 155)),
      compute: function (v) {
        var bmr = mifflin(v);
        return { primary: ['BMR', nf(bmr, 0) + ' kcal/day'],
          table: { head: ['Activity level', 'Calories per day'], rows: ACTIVITY.options.map(function (o) { return [o[1], nf(bmr * +o[0], 0) + ' kcal']; }) },
          note: 'BMR is the energy your body uses at complete rest, estimated with the Mifflin-St Jeor equation.' };
      }
    };
  
    calcs['ideal-weight'] = {
      fields: [SEX, UNITS].concat(heightF(175, 5, 9)),
      compute: function (v) {
        var cm = hCm(v), over = cm / 2.54 - 60, m = cm / 100, male = v.sex === 'm';
        if (over < 0) fail('These formulas apply to heights of 5 ft (152.4 cm) and above.');
        var f = [['Robinson (1983)', male ? 52 + 1.9 * over : 49 + 1.7 * over], ['Miller (1983)', male ? 56.2 + 1.41 * over : 53.1 + 1.36 * over],
          ['Devine (1974)', male ? 50 + 2.3 * over : 45.5 + 2.3 * over], ['Hamwi (1964)', male ? 48 + 2.7 * over : 45.5 + 2.2 * over]];
        var avg = f.reduce(function (s, r) { return s + r[1]; }, 0) / f.length;
        return { primary: ['Ideal weight (average of formulas)', wText(avg, v)],
          items: f.map(function (r) { return [r[0], wText(r[1], v)]; })
            .concat([['Healthy BMI range', wText(18.5 * m * m, v) + ' to ' + wText(25 * m * m, v)]]) };
      }
    };
  
    function hms(sec) {
      sec = Math.round(sec);
      var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
      return (h ? h + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }
    calcs.pace = {
      fields: [
        { id: 'dist', label: 'Distance', value: 10, min: 0.001 },
        { id: 'unit', label: 'Distance unit', type: 'select', options: [['1', 'Kilometers'], ['1.609344', 'Miles'], ['0.001', 'Meters']] },
        { id: 'h', label: 'Hours', value: 0, opt: true }, { id: 'm', label: 'Minutes', value: 50, opt: true }, { id: 's', label: 'Seconds', value: 0, opt: true }
      ],
      compute: function (v) {
        var km = v.dist * +v.unit, sec = v.h * 3600 + v.m * 60 + v.s;
        if (sec <= 0) fail('Enter a time greater than zero.');
        return { primary: ['Pace', hms(sec / km) + ' per km'],
          items: [['Pace per mile', hms(sec / km * 1.609344)], ['Speed', nf(km / sec * 3600, 2) + ' km/h'],
            ['Speed', nf(km / sec * 3600 / 1.609344, 2) + ' mph'],
            ['Marathon at this pace', hms(sec / km * 42.195)], ['Half marathon at this pace', hms(sec / km * 21.0975)]] };
      }
    };
  
    calcs.pregnancy = {
      fields: [
        { id: 'lmp', label: 'First day of last period', type: 'date', value: function () { return iso(addDays(today(), -56)); } },
        { id: 'cycle', label: 'Average cycle length', value: 28, suf: 'days', min: 20, max: 45 }
      ],
      compute: function (v) {
        var lmp = D(v.lmp); if (!lmp) fail('Enter the first day of your last period.');
        var shift = v.cycle - 28, due = addDays(lmp, 280 + shift), ga = dayDiff(lmp, today()) - shift;
        if (ga < 0) fail('That date is in the future.');
        var wk = Math.floor(ga / 7);
        return { primary: ['Estimated due date', fd(due)],
          items: [['Pregnancy so far', [plural(wk, 'week'), plural(ga % 7, 'day')]],
            ['Trimester', wk < 13 ? 'First' : wk < 27 ? 'Second' : 'Third'],
            ['Estimated conception', fd(addDays(lmp, 14 + shift))],
            ['End of first trimester', fd(addDays(lmp, 91 + shift))],
            ['Days to go', nf(Math.max(dayDiff(today(), due), 0), 0)]],
          note: 'Only about 1 in 20 babies arrive on their due date. Your midwife or doctor may adjust it after a scan.' };
      }
    };
  
    calcs['due-date'] = {
      fields: [
        { id: 'method', label: 'Calculate from', type: 'select', options: [['280', 'First day of last period'], ['266', 'Conception date'], ['263', 'IVF day 3 transfer date'], ['261', 'IVF day 5 transfer date']] },
        { id: 'date', label: 'Date', type: 'date', value: function () { return iso(addDays(today(), -56)); } },
        { id: 'cycle', label: 'Average cycle length', value: 28, suf: 'days', min: 20, max: 45, show: function (v) { return v.method === '280'; } }
      ],
      compute: function (v) {
        var d = D(v.date); if (!d) fail('Enter a date.');
        var due = addDays(d, +v.method + (v.method === '280' ? v.cycle - 28 : 0)), left = dayDiff(today(), due);
        return { primary: ['Estimated due date', fd(due)],
          items: [['Full term from (37 weeks)', fd(addDays(due, -21))], ['Latest likely (42 weeks)', fd(addDays(due, 14))],
            [left >= 0 ? 'Days to go' : 'Days past due date', nf(Math.abs(left), 0)]] };
      }
    };
  
    /* ---------- math ---------- */
    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
    calcs.fraction = {
      fields: [
        { id: 'n1', label: 'First numerator', value: 1 }, { id: 'd1', label: 'First denominator', value: 2 },
        { id: 'op', label: 'Operation', type: 'select', options: [['+', 'Add (+)'], ['-', 'Subtract (-)'], ['*', 'Multiply (×)'], ['/', 'Divide (÷)']] },
        { id: 'n2', label: 'Second numerator', value: 1 }, { id: 'd2', label: 'Second denominator', value: 3 }
      ],
      compute: function (v) {
        [v.n1, v.d1, v.n2, v.d2].forEach(function (x) { if (!Number.isInteger(x)) fail('Numerators and denominators must be whole numbers.'); });
        if (v.d1 === 0 || v.d2 === 0) fail('A denominator cannot be zero.');
        var n, d;
        if (v.op === '+') { n = v.n1 * v.d2 + v.n2 * v.d1; d = v.d1 * v.d2; }
        else if (v.op === '-') { n = v.n1 * v.d2 - v.n2 * v.d1; d = v.d1 * v.d2; }
        else if (v.op === '*') { n = v.n1 * v.n2; d = v.d1 * v.d2; }
        else { if (v.n2 === 0) fail('Cannot divide by zero.'); n = v.n1 * v.d2; d = v.d1 * v.n2; }
        if (d < 0) { n = -n; d = -d; }
        var g = gcd(n, d); n /= g; d /= g;
        var items = [['Decimal', nf(n / d, 8)]];
        if (d !== 1 && Math.abs(n) > d) {
          var w = Math.trunc(n / d);
          items.unshift(['Mixed number', w + ' ' + Math.abs(n - w * d) + '/' + d]);
        }
        var sym = { '+': '+', '-': '-', '*': '×', '/': '÷' }[v.op];
        items.push(['Working', v.n1 + '/' + v.d1 + ' ' + sym + ' ' + v.n2 + '/' + v.d2]);
        return { primary: ['Result', d === 1 ? String(n) : n + '/' + d], items: items };
      }
    };
  
    calcs.percentage = {
      fields: [
        { id: 'mode', label: 'Question', type: 'select', options: [['of', 'What is X% of Y?'], ['is', 'X is what percent of Y?'], ['chg', 'Percent change from X to Y'], ['inc', 'Y increased or decreased by X%']] },
        { id: 'x', label: 'X', value: 15 }, { id: 'y', label: 'Y', value: 200 }
      ],
      compute: function (v) {
        if (v.mode === 'of') return { primary: [nf(v.x, 6) + '% of ' + nf(v.y, 6), nf(v.x / 100 * v.y, 6)] };
        if (v.mode === 'inc') return { primary: [nf(v.y, 6) + ' changed by ' + nf(v.x, 6) + '%', nf(v.y * (1 + v.x / 100), 6)], items: [['Change', nf(v.y * v.x / 100, 6)]] };
        if (v.mode === 'is') { if (v.y === 0) fail('Y cannot be zero.'); return { primary: [nf(v.x, 6) + ' as a percent of ' + nf(v.y, 6), pct(v.x / v.y * 100, 4)] }; }
        if (v.x === 0) fail('X cannot be zero for a percent change.');
        var c = (v.y - v.x) / Math.abs(v.x) * 100;
        return { primary: [c >= 0 ? 'Increase' : 'Decrease', pct(Math.abs(c), 4)], items: [['Difference', nf(v.y - v.x, 6)]] };
      }
    };
  
    calcs['random-number'] = {
      action: 'Generate',
      fields: [
        { id: 'min', label: 'Minimum', value: 1 }, { id: 'max', label: 'Maximum', value: 100 },
        { id: 'count', label: 'How many numbers', value: 1, min: 1, max: 1000 },
        { id: 'type', label: 'Type', type: 'select', options: [['int', 'Whole numbers'], ['dec', 'Decimals']] },
        { id: 'dup', label: 'Allow duplicates', type: 'check', value: true }
      ],
      compute: function (v) {
        if (v.max < v.min) fail('Maximum must be greater than or equal to minimum.');
        var out = [], n = Math.round(v.count);
        if (v.type === 'dec') { for (var i = 0; i < n; i++) out.push(nf(v.min + Math.random() * (v.max - v.min), 4)); }
        else {
          var lo = Math.ceil(v.min), hi = Math.floor(v.max), span = hi - lo + 1;
          if (span < 1) fail('There are no whole numbers in that range.');
          if (!v.dup && n > span) fail('Only ' + nf(span, 0) + ' unique whole numbers exist in that range.');
          if (v.dup) { for (var j = 0; j < n; j++) out.push(String(lo + Math.floor(Math.random() * span))); }
          else { var seen = {}; while (out.length < n) { var x = lo + Math.floor(Math.random() * span); if (!seen[x]) { seen[x] = 1; out.push(String(x)); } } }
        }
        return { primary: [n === 1 ? 'Random number' : n + ' random numbers', out.join(', ')], copy: true };
      }
    };
  
    calcs.triangle = {
      fields: [
        { id: 'mode', label: 'Known values', type: 'select', options: [['sss', 'Three sides (SSS)'], ['sas', 'Two sides and the angle between (SAS)'], ['asa', 'Two angles and the side between (ASA)']] },
        { id: 'a', label: 'Side a', value: 3, min: 1e-9, show: function (v) { return v.mode !== 'asa'; } },
        { id: 'b', label: 'Side b', value: 4, min: 1e-9, show: function (v) { return v.mode !== 'asa'; } },
        { id: 'c', label: 'Side c', value: 5, min: 1e-9, show: function (v) { return v.mode !== 'sas'; } },
        { id: 'C', label: 'Angle C (between a and b)', value: 90, suf: '°', min: 1e-9, show: function (v) { return v.mode === 'sas'; } },
        { id: 'A', label: 'Angle A', value: 36.87, suf: '°', min: 1e-9, show: function (v) { return v.mode === 'asa'; } },
        { id: 'B', label: 'Angle B', value: 53.13, suf: '°', min: 1e-9, show: function (v) { return v.mode === 'asa'; } }
      ],
      compute: function (v) {
        var R = Math.PI / 180, a = v.a, b = v.b, c = v.c;
        if (v.mode === 'sas') { if (v.C >= 180) fail('The angle must be less than 180°.'); c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(v.C * R)); }
        if (v.mode === 'asa') {
          var Cc = 180 - v.A - v.B; if (Cc <= 0) fail('The two angles must add up to less than 180°.');
          a = c * Math.sin(v.A * R) / Math.sin(Cc * R); b = c * Math.sin(v.B * R) / Math.sin(Cc * R);
        }
        if (a + b <= c || a + c <= b || b + c <= a) fail('Those sides cannot form a triangle. Each side must be shorter than the other two combined.');
        var A = Math.acos((b * b + c * c - a * a) / (2 * b * c)) / R, B = Math.acos((a * a + c * c - b * b) / (2 * a * c)) / R, C = 180 - A - B;
        var s = (a + b + c) / 2, area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
        var eq = function (x, y) { return Math.abs(x - y) < 1e-9 * Math.max(x, y); };
        var bySide = eq(a, b) && eq(b, c) ? 'Equilateral' : (eq(a, b) || eq(b, c) || eq(a, c)) ? 'Isosceles' : 'Scalene';
        var mx = Math.max(A, B, C), byAngle = Math.abs(mx - 90) < 1e-6 ? 'Right-angled' : mx > 90 ? 'Obtuse' : 'Acute';
        return { primary: ['Area', nf(area, 4)],
          items: [['Sides a, b, c', [a, b, c].map(function (x) { return nf(x, 4); }).join(', ')],
            ['Angles A, B, C', [A, B, C].map(function (x) { return nf(x, 2) + '°'; }).join(', ')],
            ['Perimeter', nf(a + b + c, 4)], ['Type', [bySide, byAngle]],
            ['Heights onto a, b, c', [a, b, c].map(function (x) { return nf(2 * area / x, 4); }).join(', ')],
            ['Inradius', nf(area / s, 4)], ['Circumradius', nf(a * b * c / (4 * area), 4)]] };
      }
    };
  
    calcs['standard-deviation'] = {
      fields: [
        { id: 'data', label: 'Numbers (separate with commas, spaces or new lines)', type: 'textarea', value: '10, 12, 23, 23, 16, 23, 21, 16' },
        { id: 'kind', label: 'Data is a', type: 'select', options: [['s', 'Sample'], ['p', 'Population']] }
      ],
      compute: function (v) {
        var parts = String(v.data).split(/[\s,;]+/).filter(Boolean), xs = parts.map(Number);
        if (!xs.length) fail('Enter at least one number.');
        if (xs.some(isNaN)) fail(tf('"{a}" is not a number.', { a: parts[xs.findIndex(isNaN)] }));
        var n = xs.length, sum = xs.reduce(function (s, x) { return s + x; }, 0), mean = sum / n;
        var ss = xs.reduce(function (s, x) { return s + (x - mean) * (x - mean); }, 0);
        if (v.kind === 's' && n < 2) fail('A sample needs at least two numbers.');
        var variance = ss / (v.kind === 's' ? n - 1 : n), sd = Math.sqrt(variance);
        var sorted = xs.slice().sort(function (p, q) { return p - q; });
        var median = n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
        return { primary: [(v.kind === 's' ? 'Sample' : 'Population') + ' standard deviation', nf(sd, 6)],
          items: [['Variance', nf(variance, 6)], ['Mean', nf(mean, 6)], ['Median', nf(median, 6)], ['Count', nf(n, 0)], ['Sum', nf(sum, 6)],
            ['Minimum and maximum', nf(sorted[0], 6) + ' and ' + nf(sorted[n - 1], 6)], ['Standard error of the mean', nf(sd / Math.sqrt(n), 6)]] };
      }
    };
  
    /* ---------- other ---------- */
    calcs.age = {
      fields: [
        { id: 'dob', label: 'Date of birth', type: 'date', value: '1990-01-01' },
        { id: 'on', label: 'Age on this date', type: 'date', value: function () { return iso(today()); } }
      ],
      compute: function (v) {
        var a = D(v.dob), b = D(v.on); if (!a || !b) fail('Enter both dates.');
        if (b < a) fail('The second date must be on or after the date of birth.');
        var o = ymd(a, b), days = dayDiff(a, b);
        var next = addYM(a, o.y, 0); if (next <= b) next = addYM(a, o.y + 1, 0);
        return { primary: ['Age', ymdText(o)],
          items: [['In months', [plural(o.y * 12 + o.m, 'month'), plural(o.d, 'day')]],
            ['In weeks', [plural(Math.floor(days / 7), 'week'), plural(days % 7, 'day')]],
            ['In days', nf(days, 0)], ['In hours', nf(days * 24, 0)], ['In minutes', nf(days * 1440, 0)],
            ['Day of the week you were born', a.toLocaleDateString(NLOC, { weekday: 'long', timeZone: 'UTC' })], ['Next birthday', fd(next)], ['Days until next birthday', nf(dayDiff(b, next), 0)]] };
      }
    };
  
    function weekdays(a, b) {
      var n = dayDiff(a, b), full = Math.floor(n / 7), c = full * 5, d = addDays(a, full * 7);
      for (; d < b; d = addDays(d, 1)) { var w = d.getUTCDay(); if (w !== 0 && w !== 6) c++; }
      return c;
    }
    calcs.date = {
      fields: [
        { id: 'mode', label: 'Calculation', type: 'select', options: [['diff', 'Days between two dates'], ['add', 'Add to or subtract from a date']] },
        { id: 'start', label: 'Start date', type: 'date', value: function () { return iso(today()); } },
        { id: 'end', label: 'End date', type: 'date', value: function () { return iso(addDays(today(), 90)); }, show: function (v) { return v.mode === 'diff'; } },
        { id: 'op', label: 'Operation', type: 'select', options: [['1', 'Add'], ['-1', 'Subtract']], show: function (v) { return v.mode === 'add'; } },
        { id: 'y', label: 'Years', value: 0, opt: true, show: function (v) { return v.mode === 'add'; } },
        { id: 'mo', label: 'Months', value: 0, opt: true, show: function (v) { return v.mode === 'add'; } },
        { id: 'w', label: 'Weeks', value: 0, opt: true, show: function (v) { return v.mode === 'add'; } },
        { id: 'd', label: 'Days', value: 30, opt: true, show: function (v) { return v.mode === 'add'; } }
      ],
      compute: function (v) {
        var a = D(v.start); if (!a) fail('Enter a start date.');
        if (v.mode === 'add') {
          var s = +v.op, r = addDays(addYM(a, s * Math.round(v.y), s * Math.round(v.mo)), s * Math.round(v.w * 7 + v.d));
          return { primary: ['Resulting date', fd(r)], items: [['Days from start date', nf(dayDiff(a, r), 0)]] };
        }
        var b = D(v.end); if (!b) fail('Enter an end date.');
        if (b < a) { var t = a; a = b; b = t; }
        var days = dayDiff(a, b);
        return { primary: ['Difference', plural(days, 'day')],
          items: [['Years, months, days', ymdText(ymd(a, b))], ['Weeks', [plural(Math.floor(days / 7), 'week'), plural(days % 7, 'day')]],
            ['Weekdays (Mon to Fri)', nf(weekdays(a, b), 0)], ['Weekend days', nf(days - weekdays(a, b), 0)], ['Hours', nf(days * 24, 0)]],
          note: 'The end date itself is not counted.' };
      }
    };
  
    calcs.time = {
      fields: [
        { id: 'd1', label: 'Days', value: 0, opt: true }, { id: 'h1', label: 'Hours', value: 2, opt: true },
        { id: 'm1', label: 'Minutes', value: 45, opt: true }, { id: 's1', label: 'Seconds', value: 0, opt: true },
        { id: 'op', label: 'Operation', type: 'select', wide: true, options: [['1', 'Add (+)'], ['-1', 'Subtract (-)']] },
        { id: 'd2', label: 'Days', value: 0, opt: true }, { id: 'h2', label: 'Hours', value: 1, opt: true },
        { id: 'm2', label: 'Minutes', value: 30, opt: true }, { id: 's2', label: 'Seconds', value: 0, opt: true }
      ],
      compute: function (v) {
        var t = v.d1 * 86400 + v.h1 * 3600 + v.m1 * 60 + v.s1 + (+v.op) * (v.d2 * 86400 + v.h2 * 3600 + v.m2 * 60 + v.s2);
        var neg = t < 0, x = Math.abs(t), d = Math.floor(x / 86400), h = Math.floor(x % 86400 / 3600), m = Math.floor(x % 3600 / 60), s = +(x % 60).toFixed(3);
        return { primary: [neg ? 'Result (negative)' : 'Result', [plural(d, 'day'), plural(h, 'hour'), plural(m, 'minute'), nf(s, 3) + ' seconds']],
          items: [['Total days', nf(t / 86400, 4)], ['Total hours', nf(t / 3600, 4)], ['Total minutes', nf(t / 60, 2)], ['Total seconds', nf(t, 3)]] };
      }
    };
  
    function tm(s) { var p = String(s || '').split(':'); return p.length < 2 ? NaN : +p[0] * 60 + +p[1]; }
    calcs.hours = {
      fields: [
        { id: 'start', label: 'Start time', type: 'time', value: '09:00' }, { id: 'end', label: 'End time', type: 'time', value: '17:30' },
        { id: 'brk', label: 'Unpaid break', value: 30, suf: 'min', opt: true },
        { id: 'rate', label: 'Hourly rate (optional)', value: '', pre: 'cur', opt: true }
      ],
      compute: function (v) {
        var a = tm(v.start), b = tm(v.end); if (isNaN(a) || isNaN(b)) fail('Enter a start and end time.');
        var mins = b - a; if (mins < 0) mins += 1440;
        mins -= v.brk; if (mins < 0) fail('The break is longer than the shift.');
        var items = [['Decimal hours', nf(mins / 60, 2)], ['Total minutes', nf(mins, 0)]];
        if (v.rate > 0) items.push(['Pay', money(mins / 60 * v.rate)]);
        return { primary: ['Time worked', [plural(Math.floor(mins / 60), 'hour'), plural(mins % 60, 'minute')]], items: items,
          note: b < a ? 'The end time is earlier than the start time, so it is treated as the next day.' : '' };
      }
    };
  
    var GRADES = [['4', 'A+'], ['4', 'A'], ['3.7', 'A-'], ['3.3', 'B+'], ['3', 'B'], ['2.7', 'B-'], ['2.3', 'C+'], ['2', 'C'], ['1.7', 'C-'], ['1.3', 'D+'], ['1', 'D'], ['0.7', 'D-'], ['0', 'F']]
      .map(function (g) { return [g[1] + '|' + g[0], g[1] + ' (' + g[0] + ')']; });
    calcs.gpa = {
      fields: [{ id: 'rows', label: 'Courses', type: 'rows', add: 'Add course', cols: [
        { id: 'name', label: 'Course (optional)', type: 'text' }, { id: 'credits', label: 'Credits', type: 'number' },
        { id: 'grade', label: 'Grade', type: 'select', options: GRADES }],
        value: [{ name: 'Math', credits: 3, grade: 'A|4' }, { name: 'English', credits: 3, grade: 'B+|3.3' }, { name: 'History', credits: 4, grade: 'A-|3.7' }, { name: 'Biology', credits: 4, grade: 'B|3' }] }],
      compute: function (v) {
        var rows = v.rows.filter(function (r) { return r.credits > 0; });
        if (!rows.length) fail('Enter credits for at least one course.');
        var cr = 0, pts = 0;
        rows.forEach(function (r) { cr += r.credits; pts += r.credits * +r.grade.split('|')[1]; });
        return { primary: ['GPA', nf(pts / cr, 2)], items: [['Total credits', nf(cr, 2)], ['Grade points', nf(pts, 2)], ['Courses counted', nf(rows.length, 0)]],
          note: 'Uses the standard 4.0 scale where A and A+ are both 4.0. Check your school for its own scale.' };
      }
    };
  
    calcs.grade = {
      fields: [{ id: 'rows', label: 'Assignments', type: 'rows', add: 'Add assignment', cols: [
        { id: 'name', label: 'Assignment (optional)', type: 'text' }, { id: 'grade', label: 'Grade (%)', type: 'number' }, { id: 'weight', label: 'Weight (%)', type: 'number' }],
        value: [{ name: 'Homework', grade: 90, weight: 20 }, { name: 'Midterm', grade: 78, weight: 30 }, { name: 'Project', grade: 85, weight: 20 }] },
        { id: 'target', label: 'Grade you want overall (optional)', value: 85, suf: '%', opt: true }],
      compute: function (v) {
        var rows = v.rows.filter(function (r) { return r.weight > 0 && !isNaN(r.grade); });
        if (!rows.length) fail('Enter a grade and weight for at least one assignment.');
        var w = 0, gw = 0;
        rows.forEach(function (r) { w += r.weight; gw += r.grade * r.weight; });
        var items = [['Weight graded so far', pct(w)]], note = '';
        if (w > 100 + 1e-9) note = 'Your weights add up to more than 100%.';
        else if (v.target > 0 && w < 100 - 1e-9) {
          var need = (v.target * 100 - gw) / (100 - w);
          items.push(['Remaining weight', pct(100 - w)]);
          items.push(['Needed on remaining work for ' + pct(v.target), pct(need)]);
          if (need > 100) note = 'That target needs more than 100% on the remaining work.';
        }
        return { primary: ['Current grade', pct(gw / w)], items: items, note: note };
      }
    };
  
    calcs.concrete = {
      fields: [
        { id: 'shape', label: 'Shape', type: 'select', options: [['slab', 'Slab, footing or wall'], ['col', 'Round column or hole']] },
        { id: 'units', label: 'Units', type: 'select', value: unitDefault, options: [['us', 'US (ft, in)'], ['metric', 'Metric (m, cm)']] },
        { id: 'len', label: 'Length', value: 10, suf: function (v) { return isUS(v) ? 'ft' : 'm'; }, min: 0.001, show: function (v) { return v.shape === 'slab'; } },
        { id: 'wid', label: 'Width', value: 10, suf: function (v) { return isUS(v) ? 'ft' : 'm'; }, min: 0.001, show: function (v) { return v.shape === 'slab'; } },
        { id: 'thick', label: 'Thickness', value: 4, suf: function (v) { return isUS(v) ? 'in' : 'cm'; }, min: 0.001, show: function (v) { return v.shape === 'slab'; } },
        { id: 'dia', label: 'Diameter', value: 12, suf: function (v) { return isUS(v) ? 'in' : 'cm'; }, min: 0.001, show: function (v) { return v.shape === 'col'; } },
        { id: 'ht', label: 'Height or depth', value: 4, suf: function (v) { return isUS(v) ? 'ft' : 'm'; }, min: 0.001, show: function (v) { return v.shape === 'col'; } },
        { id: 'qty', label: 'Quantity', value: 1, min: 1 }
      ],
      compute: function (v) {
        var L = isUS(v) ? 0.3048 : 1, S = isUS(v) ? 0.0254 : 0.01, m3;
        if (v.shape === 'slab') m3 = v.len * L * v.wid * L * v.thick * S;
        else m3 = Math.PI * Math.pow(v.dia * S / 2, 2) * v.ht * L;
        m3 *= v.qty;
        var ft3 = m3 / 0.028316846592;
        return { primary: ['Concrete needed', isUS(v) ? nf(ft3 / 27, 2) + ' cubic yards' : nf(m3, 2) + ' m³'],
          items: [['Cubic meters', nf(m3, 3)], ['Cubic yards', nf(ft3 / 27, 3)], ['Cubic feet', nf(ft3, 2)],
            ['80 lb bags (0.6 cu ft each)', nf(Math.ceil(ft3 / 0.6), 0)], ['60 lb bags (0.45 cu ft each)', nf(Math.ceil(ft3 / 0.45), 0)],
            ['Approximate weight', nf(m3 * 2400, 0) + ' kg (' + nf(m3 * 2400 / 0.45359237, 0) + ' lb)']],
          note: 'Order 5% to 10% extra to allow for spillage and uneven ground.' };
      }
    };
  
    function ipText(n) { return [n >>> 24, n >>> 16 & 255, n >>> 8 & 255, n & 255].join('.'); }
    calcs.subnet = {
      fields: [{ id: 'ip', label: 'IPv4 address', type: 'text', value: '192.168.1.10' }, { id: 'prefix', label: 'Prefix length (CIDR)', value: 24, pre: '/', min: 0, max: 32 }],
      compute: function (v) {
        var p = String(v.ip).trim().split('.');
        if (p.length !== 4 || p.some(function (x) { return !/^\d{1,3}$/.test(x) || +x > 255; })) fail('Enter a valid IPv4 address such as 192.168.1.10.');
        if (!Number.isInteger(v.prefix)) fail('The prefix must be a whole number from 0 to 32.');
        var ip = ((+p[0] << 24) | (+p[1] << 16) | (+p[2] << 8) | +p[3]) >>> 0, n = v.prefix;
        var mask = n === 0 ? 0 : (0xFFFFFFFF << (32 - n)) >>> 0, net = (ip & mask) >>> 0, bc = (net | ~mask) >>> 0;
        var hosts = n === 32 ? 1 : n === 31 ? 2 : Math.pow(2, 32 - n) - 2;
        var o = +p[0], cls = o < 128 ? 'A' : o < 192 ? 'B' : o < 224 ? 'C' : o < 240 ? 'D (multicast)' : 'E (reserved)';
        var priv = o === 10 || (o === 172 && +p[1] >= 16 && +p[1] <= 31) || (o === 192 && +p[1] === 168);
        return { primary: ['Network', ipText(net) + '/' + n],
          items: [['Subnet mask', ipText(mask)], ['Wildcard mask', ipText(~mask >>> 0)], ['Broadcast address', ipText(bc)],
            ['Usable host range', n >= 31 ? ipText(net) + ' to ' + ipText(bc) : ipText(net + 1) + ' to ' + ipText(bc - 1)],
            ['Usable hosts', nf(hosts, 0)], ['Total addresses', nf(Math.pow(2, 32 - n), 0)],
            ['Class', cls], ['Type', priv ? 'Private' : 'Public'],
            ['Binary mask', (mask >>> 0).toString(2).padStart(32, '0').replace(/(.{8})(?=.)/g, '$1.')]] };
      }
    };
  
    function randInt(n) {
      var c = root.crypto || (typeof require === 'function' ? require('crypto').webcrypto : null);
      if (!c || !c.getRandomValues) return Math.floor(Math.random() * n);
      var lim = Math.floor(4294967296 / n) * n, buf = new Uint32Array(1);
      do { c.getRandomValues(buf); } while (buf[0] >= lim);
      return buf[0] % n;
    }
    calcs.password = {
      action: 'Generate',
      fields: [
        { id: 'len', label: 'Length', value: 16, min: 4, max: 128 },
        { id: 'lower', label: 'Lowercase letters (a-z)', type: 'check', value: true }, { id: 'upper', label: 'Uppercase letters (A-Z)', type: 'check', value: true },
        { id: 'digits', label: 'Numbers (0-9)', type: 'check', value: true }, { id: 'symbols', label: 'Symbols (!@#$...)', type: 'check', value: true },
        { id: 'clear', label: 'Leave out look-alikes (l, 1, I, O, 0)', type: 'check', value: false }
      ],
      compute: function (v) {
        var sets = [];
        if (v.lower) sets.push('abcdefghijklmnopqrstuvwxyz'); if (v.upper) sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
        if (v.digits) sets.push('0123456789'); if (v.symbols) sets.push('!@#$%^&*()-_=+[]{};:,.?/');
        if (v.clear) sets = sets.map(function (s) { return s.replace(/[l1IO0o]/g, ''); });
        if (!sets.length) fail('Choose at least one type of character.');
        var n = Math.round(v.len), all = sets.join(''), pw;
        for (var tries = 0; tries < 200; tries++) {
          pw = ''; for (var i = 0; i < n; i++) pw += all.charAt(randInt(all.length));
          if (n < sets.length || sets.every(function (s) { return s.split('').some(function (ch) { return pw.indexOf(ch) >= 0; }); })) break;
        }
        var bits = n * Math.log2(all.length);
        return { primary: ['Password', pw], copy: true, mono: true,
          items: [['Strength', bits < 40 ? 'Weak' : bits < 60 ? 'Fair' : bits < 80 ? 'Strong' : 'Very strong'], ['Entropy', nf(bits, 0) + ' bits'], ['Character pool', nf(all.length, 0)]],
          note: 'Generated in your browser. Nothing is sent to or stored on this site.' };
      }
    };
  
    var CONV = {
      length: ['Length', { mm: ['Millimeters', 0.001], cm: ['Centimeters', 0.01], m: ['Meters', 1], km: ['Kilometers', 1000], 'in': ['Inches', 0.0254], ft: ['Feet', 0.3048], yd: ['Yards', 0.9144], mi: ['Miles', 1609.344], nmi: ['Nautical miles', 1852] }, 'm', 'ft'],
      weight: ['Weight', { mg: ['Milligrams', 1e-6], g: ['Grams', 0.001], kg: ['Kilograms', 1], t: ['Tonnes', 1000], oz: ['Ounces', 0.028349523125], lb: ['Pounds', 0.45359237], st: ['Stone', 6.35029318], ton: ['US tons', 907.18474] }, 'kg', 'lb'],
      temp: ['Temperature', { c: ['Celsius', 0], f: ['Fahrenheit', 0], k: ['Kelvin', 0] }, 'c', 'f'],
      area: ['Area', { cm2: ['Square centimeters', 1e-4], m2: ['Square meters', 1], ha: ['Hectares', 1e4], km2: ['Square kilometers', 1e6], in2: ['Square inches', 0.00064516], ft2: ['Square feet', 0.09290304], yd2: ['Square yards', 0.83612736], ac: ['Acres', 4046.8564224], mi2: ['Square miles', 2589988.110336] }, 'm2', 'ft2'],
      volume: ['Volume', { ml: ['Milliliters', 0.001], l: ['Liters', 1], m3: ['Cubic meters', 1000], tsp: ['Teaspoons (US)', 0.00492892159375], tbsp: ['Tablespoons (US)', 0.01478676478125], floz: ['Fluid ounces (US)', 0.0295735295625], cup: ['Cups (US)', 0.2365882365], pt: ['Pints (US)', 0.473176473], qt: ['Quarts (US)', 0.946352946], gal: ['Gallons (US)', 3.785411784], galuk: ['Gallons (UK)', 4.54609], ft3: ['Cubic feet', 28.316846592], in3: ['Cubic inches', 0.016387064] }, 'l', 'gal'],
      speed: ['Speed', { ms: ['Meters per second', 1], kmh: ['Kilometers per hour', 1 / 3.6], mph: ['Miles per hour', 0.44704], kn: ['Knots', 1852 / 3600], fts: ['Feet per second', 0.3048] }, 'kmh', 'mph'],
      time: ['Time', { ms: ['Milliseconds', 0.001], s: ['Seconds', 1], min: ['Minutes', 60], h: ['Hours', 3600], d: ['Days', 86400], wk: ['Weeks', 604800], yr: ['Years (365 days)', 31536000] }, 'h', 'min'],
      data: ['Data', { bit: ['Bits', 0.125], B: ['Bytes', 1], KB: ['Kilobytes (KB)', 1e3], MB: ['Megabytes (MB)', 1e6], GB: ['Gigabytes (GB)', 1e9], TB: ['Terabytes (TB)', 1e12], KiB: ['Kibibytes (KiB)', 1024], MiB: ['Mebibytes (MiB)', 1048576], GiB: ['Gibibytes (GiB)', 1073741824] }, 'GB', 'MB']
    };
    function convOpts(v) { var u = CONV[v.cat || 'length'][1]; return Object.keys(u).map(function (k) { return [k, u[k][0]]; }); }
    function convert(cat, x, from, to) {
      if (cat === 'temp') {
        var c = from === 'c' ? x : from === 'f' ? (x - 32) * 5 / 9 : x - 273.15;
        return to === 'c' ? c : to === 'f' ? c * 9 / 5 + 32 : c + 273.15;
      }
      var u = CONV[cat][1]; return x * u[from][1] / u[to][1];
    }
    calcs.conversion = {
      fields: [
        { id: 'cat', label: 'Measurement', type: 'select', options: Object.keys(CONV).map(function (k) { return [k, CONV[k][0]]; }) },
        { id: 'x', label: 'Value', value: 1 },
        { id: 'from', label: 'From', type: 'select', options: convOpts, value: function (v) { return CONV[(v && v.cat) || 'length'][2]; } },
        { id: 'to', label: 'To', type: 'select', options: convOpts, value: function (v) { return CONV[(v && v.cat) || 'length'][3]; } }
      ],
      compute: function (v) {
        var u = CONV[v.cat][1]; if (!u[v.from] || !u[v.to]) fail('Choose the units to convert between.');
        var sig = function (x) { return isFinite(x) ? Number(x.toPrecision(10)).toLocaleString(NLOC, { maximumFractionDigits: 10 }) : '-'; };
        return { primary: [nf(v.x, 10) + ' ' + u[v.from][0].toLowerCase() + ' is', sig(convert(v.cat, v.x, v.from, v.to)) + ' ' + u[v.to][0].toLowerCase()],
          table: { head: ['Unit', 'Value'], rows: Object.keys(u).map(function (k) { return [u[k][0], sig(convert(v.cat, v.x, v.from, k))]; }) } };
      }
    };
  
    /* ---------- Islamic ---------- */
    var NISAB_GOLD_G = 87.48, NISAB_SILVER_G = 612.36;
    /* Rough US-dollar to local rates (November 2026) so the default metal and food prices start near the right size.
       Visitors are asked to enter today's local prices. */
    var FX = { USD: 1, GBP: 0.76, EUR: 0.86, CAD: 1.4, AUD: 1.53, NZD: 1.75, CHF: 0.8, AED: 3.67, SAR: 3.75, QAR: 3.64, KWD: 0.31, BHD: 0.38, OMR: 0.38,
      JOD: 0.71, PKR: 281, INR: 88, BDT: 122, LKR: 300, MYR: 4.2, SGD: 1.3, IDR: 16600, TRY: 42, EGP: 48, MAD: 9.2, DZD: 130, TND: 2.9, NGN: 1460, ZAR: 17.5, KES: 129 };
    function localPrice(usd) { var r = FX[curCode]; return r ? Number((usd * r).toPrecision(3)) : usd; }
    function whole(v, ids) {
      ids.forEach(function (k) { if (v[k] !== Math.floor(v[k])) fail('Enter whole numbers of people.'); });
    }
  
    /* exact fractions for inheritance shares */
    function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a || 1; }
    function Fr(n, d) { var g = gcd(n, d); return { n: n / g, d: d / g }; }
    function fadd(a, b) { return Fr(a.n * b.d + b.n * a.d, a.d * b.d); }
    function fsub(a, b) { return Fr(a.n * b.d - b.n * a.d, a.d * b.d); }
    function fmul(a, b) { return Fr(a.n * b.n, a.d * b.d); }
    function fdiv(a, b) { return Fr(a.n * b.d, a.d * b.n); }
    function fval(a) { return a.n / a.d; }
    function ftxt(a) { return a.n === 0 ? '0' : a.d === 1 ? String(a.n) : a.n + '/' + a.d; }
  
    calcs.zakat = {
      fields: [
        { id: 'basis', label: 'Nisab standard', type: 'select', options: [['silver', 'Silver: 612.36 g (lower threshold)'], ['gold', 'Gold: 87.48 g']] },
        { id: 'goldPrice', label: 'Gold price per gram (24 carat)', value: function () { return localPrice(120); }, pre: 'cur', min: 0.0001 },
        { id: 'silverPrice', label: 'Silver price per gram', value: function () { return localPrice(1.46); }, pre: 'cur', min: 0.0001 },
        { id: 'cash', label: 'Cash at home and in bank accounts', value: 10000, pre: 'cur', opt: true, min: 0 },
        { id: 'goldG', label: 'Gold you own', value: 0, suf: 'g', opt: true, min: 0 },
        { id: 'karat', label: 'Purity of your gold', type: 'select', value: '22', options: [['24', '24 carat'], ['22', '22 carat'], ['21', '21 carat'], ['18', '18 carat'], ['14', '14 carat']] },
        { id: 'silverG', label: 'Silver you own', value: 0, suf: 'g', opt: true, min: 0 },
        { id: 'invest', label: 'Shares, funds and other investments', value: 0, pre: 'cur', opt: true, min: 0 },
        { id: 'business', label: 'Business stock and goods for sale', value: 0, pre: 'cur', opt: true, min: 0 },
        { id: 'owed', label: 'Money owed to you that you expect back', value: 0, pre: 'cur', opt: true, min: 0 },
        { id: 'other', label: 'Other zakatable wealth', value: 0, pre: 'cur', opt: true, min: 0 },
        { id: 'debts', label: 'Debts and bills due now', value: 0, pre: 'cur', opt: true, min: 0 }
      ],
      compute: function (v) {
        var goldVal = v.goldG * (+v.karat / 24) * v.goldPrice, silverVal = v.silverG * v.silverPrice;
        var assets = v.cash + goldVal + silverVal + v.invest + v.business + v.owed + v.other, net = assets - v.debts;
        var nisab = v.basis === 'gold' ? NISAB_GOLD_G * v.goldPrice : NISAB_SILVER_G * v.silverPrice, due = net >= nisab ? net * 0.025 : 0;
        return { primary: ['Zakat due', money(due)],
          items: [['Total zakatable assets', money(assets)], ['Less debts due now', money(v.debts)], ['Net zakatable wealth', money(net)],
            ['Nisab threshold', money(nisab)], ['Value of your gold', money(goldVal)], ['Value of your silver', money(silverVal)], ['Zakat rate', '2.5%']],
          note: net >= nisab
            ? 'Your wealth is above the nisab. Zakat is due once it has stayed above the nisab for one lunar year (hawl). Check today\'s gold and silver prices before you pay.'
            : 'Your wealth is below the nisab, so no zakat is due on it this year. Check today\'s gold and silver prices, as the threshold moves with them.' };
      }
    };
  
    calcs['zakat-al-fitr'] = {
      fields: [
        { id: 'people', label: 'People you are paying for', value: 4, min: 1 },
        { id: 'mode', label: 'Work out the amount from', type: 'select', options: [['amount', 'A set amount per person'], ['food', 'The price of a staple food']] },
        { id: 'per', label: 'Amount per person', value: function () { return localPrice(10); }, pre: 'cur', min: 0.01, show: function (v) { return v.mode === 'amount'; } },
        { id: 'kg', label: 'Price of 1 kg of staple food (rice, wheat, dates)', value: function () { return localPrice(2); }, pre: 'cur', min: 0.01, show: function (v) { return v.mode === 'food'; } },
        { id: 'sa', label: 'Weight of one sa\'', value: 2.5, suf: 'kg', min: 1, max: 4, show: function (v) { return v.mode === 'food'; } }
      ],
      compute: function (v) {
        whole(v, ['people']);
        var per = v.mode === 'food' ? v.kg * v.sa : v.per;
        return { primary: ['Zakat al-Fitr to pay', money(per * v.people)],
          items: [['Amount per person', money(per)], ['People', nf(v.people, 0)]].concat(v.mode === 'food' ? [['Food per person', nf(v.sa, 2) + ' kg'], ['Total food', nf(v.sa * v.people, 2) + ' kg']] : []),
          note: 'Pay for yourself and everyone you support, including children, before the Eid al-Fitr prayer. Many mosques and charities publish a set amount each Ramadan.' };
      }
    };
  
    calcs['fidya-kaffarah'] = {
      fields: [
        { id: 'type', label: 'What you need to pay', type: 'select', options: [['fidya', 'Fidya: fasts you cannot make up'], ['kaffarah', 'Kaffarah: a fast broken on purpose'], ['oath', 'Kaffarah for a broken oath']] },
        { id: 'days', label: 'Number of fasts', value: 30, min: 1, show: function (v) { return v.type !== 'oath'; } },
        { id: 'oaths', label: 'Number of broken oaths', value: 1, min: 1, show: function (v) { return v.type === 'oath'; } },
        { id: 'meal', label: 'Cost of feeding one person for a day', value: function () { return localPrice(7); }, pre: 'cur', min: 0.01 }
      ],
      compute: function (v) {
        var n = v.type === 'oath' ? v.oaths : v.days;
        if (n !== Math.floor(n)) fail('Enter a whole number.');
        var per = { fidya: 1, kaffarah: 60, oath: 10 }[v.type], people = n * per;
        var notes = {
          fidya: 'Fidya is for people who cannot fast and cannot make the fasts up later, such as the elderly or the chronically ill. Feed one person for each missed fast.',
          kaffarah: 'The first form of kaffarah is fasting 60 days in a row for each fast broken on purpose. Feeding 60 people is for those who cannot fast. Scholars differ on whether several broken fasts in one Ramadan need one kaffarah or one each, so ask a scholar if this applies to you.',
          oath: 'Kaffarah for a broken oath is feeding or clothing 10 poor people, or freeing a slave. If you cannot do any of these, fast for 3 days instead.'
        };
        return { primary: [v.type === 'fidya' ? 'Fidya to pay' : 'Kaffarah to pay', money(people * v.meal)],
          items: [['People to feed', nf(people, 0)], ['Cost per person', money(v.meal)], ['People fed for each ' + (v.type === 'oath' ? 'oath' : 'fast'), nf(per, 0)]],
          note: notes[v.type] };
      }
    };
  
    calcs.waqf = {
      fields: [
        { id: 'gift', label: 'One-off gift', value: 1000, pre: 'cur', opt: true, min: 0 },
        { id: 'regular', label: 'Regular gift', value: 0, pre: 'cur', opt: true, min: 0 },
        { id: 'freq', label: 'Regular gift paid', type: 'select', value: '12', options: [['12', 'Monthly'], ['52', 'Weekly'], ['365', 'Daily'], ['1', 'Yearly']] },
        { id: 'years', label: 'Project over', value: 25, suf: 'years', min: 1, max: 100 },
        { id: 'ret', label: 'Yearly investment return', value: 7, suf: '%', min: 0, max: 50 },
        { id: 'reinv', label: 'Share of income reinvested', value: 10, suf: '%', min: 0, max: 100 },
        { id: 'feeInc', label: 'Admin fee on income', value: 10, suf: '%', min: 0, max: 100 },
        { id: 'feeGift', label: 'Admin fee on gifts', value: 10, suf: '%', min: 0, max: 100 },
        { id: 'giftAid', label: 'Add UK Gift Aid (+25%)', type: 'check', value: false }
      ],
      compute: function (v) {
        if (v.gift + v.regular <= 0) fail('Enter a one-off gift, a regular gift or both.');
        if (v.reinv + v.feeInc > 100) fail('The reinvested share and the income fee cannot add up to more than 100%.');
        var years = Math.round(v.years), cap = 0, given = 0, aid = 0, income = 0, paid = 0, fees = 0, kept = 0, rows = [];
        for (var y = 1; y <= years; y++) {
          var add = (y === 1 ? v.gift : 0) + v.regular * +v.freq, boost = v.giftAid ? add * 0.25 : 0;
          given += add; aid += boost;
          var fee = (add + boost) * v.feeGift / 100;
          cap += add + boost - fee;
          var inc = cap * v.ret / 100, back = inc * v.reinv / 100, feeI = inc * v.feeInc / 100;
          cap += back; income += inc; kept += back; paid += inc - back - feeI; fees += fee + feeI;
          rows.push([String(y), money(cap), money(inc - back - feeI), money(paid)]);
        }
        return { primary: ['Paid out to good causes over ' + plural(years, 'year'), money(paid)],
          items: [['Endowment after ' + plural(years, 'year'), money(cap)], ['Total you give', money(given)], ['Gift Aid added', money(aid)],
            ['Total income earned', money(income)], ['Income reinvested', money(kept)], ['Admin fees', money(fees)]],
          note: 'A waqf keeps its capital invested for ever and spends only the income. Returns are not guaranteed, so treat this as an estimate.',
          table: { head: ['Year', 'Endowment', 'Paid out this year', 'Paid out so far'], rows: rows } };
      }
    };
  
    calcs.inheritance = {
      fields: [
        { id: 'estate', label: 'Total estate', value: 300000, pre: 'cur', min: 0 },
        { id: 'debts', label: 'Debts and funeral costs', value: 0, pre: 'cur', opt: true, min: 0 },
        { id: 'will', label: 'Bequest in the will (wasiyyah)', value: 0, pre: 'cur', opt: true, min: 0 },
        { id: 'spouse', label: 'Surviving spouse', type: 'select', value: 'wife', options: [['none', 'None'], ['husband', 'Husband'], ['wife', 'Wife or wives']] },
        { id: 'wives', label: 'Number of wives', value: 1, min: 1, max: 4, show: function (v) { return v.spouse === 'wife'; } },
        { id: 'sons', label: 'Sons', value: 2, opt: true, min: 0 },
        { id: 'daughters', label: 'Daughters', value: 1, opt: true, min: 0 },
        { id: 'brothers', label: 'Full brothers', value: 0, opt: true, min: 0 },
        { id: 'sisters', label: 'Full sisters', value: 0, opt: true, min: 0 },
        { id: 'father', label: 'Father is alive', type: 'check', value: false },
        { id: 'mother', label: 'Mother is alive', type: 'check', value: true }
      ],
      compute: function (v) {
        whole(v, ['wives', 'sons', 'daughters', 'brothers', 'sisters']);
        var net = v.estate - v.debts;
        if (net < 0) fail('Debts and funeral costs are more than the estate, so there is nothing to inherit.');
        var bequest = Math.min(v.will, net / 3), pool = net - bequest;
        var S = v.sons, G = v.daughters, kids = S + G > 0, sib = v.brothers + v.sisters, husband = v.spouse === 'husband', W = v.spouse === 'wife' ? v.wives : 0;
        var heirs = [];
        function add(label, count, fard, rule, aw, spouse) { heirs.push({ label: label, count: count, fard: fard, rule: rule, aw: aw || 0, spouse: !!spouse, share: Fr(0, 1) }); }
        if (husband) add('Husband', 1, kids ? Fr(1, 4) : Fr(1, 2), kids ? '1/4, as there are children' : '1/2, as there are no children', 0, true);
        if (W) add(W === 1 ? 'Wife' : 'Wives (' + W + ')', W, kids ? Fr(1, 8) : Fr(1, 4), kids ? '1/8, as there are children' : '1/4, as there are no children', 0, true);
        if (v.mother) {
          if (kids || sib >= 2) add('Mother', 1, Fr(1, 6), kids ? '1/6, as there are children' : '1/6, as there are two or more siblings');
          else if (v.father && (husband || W)) add('Mother', 1, fmul(Fr(1, 3), fsub(Fr(1, 1), husband ? Fr(1, 2) : Fr(1, 4))), '1/3 of what is left after the spouse (Umariyyah case)');
          else add('Mother', 1, Fr(1, 3), '1/3, as there are no children and fewer than two siblings');
        }
        if (v.father) {
          if (S) add('Father', 1, Fr(1, 6), '1/6, as there is a son');
          else if (G) add('Father', 1, Fr(1, 6), '1/6 plus the remainder, as there are daughters but no son', 1);
          else add('Father', 1, null, 'The remainder, as there are no children', 1);
        }
        if (S) {
          add(S === 1 ? 'Son' : 'Sons (' + S + ')', S, null, 'The remainder, a son taking twice a daughter\'s share', 2);
          if (G) add(G === 1 ? 'Daughter' : 'Daughters (' + G + ')', G, null, 'The remainder, a daughter taking half a son\'s share', 1);
        } else if (G) add(G === 1 ? 'Daughter' : 'Daughters (' + G + ')', G, G === 1 ? Fr(1, 2) : Fr(2, 3), G === 1 ? '1/2, as an only daughter with no son' : '2/3 shared, as two or more daughters with no son');
        var blocked = S > 0 || v.father;
        if (!blocked && v.brothers) {
          add(v.brothers === 1 ? 'Full brother' : 'Full brothers (' + v.brothers + ')', v.brothers, null, 'The remainder, a brother taking twice a sister\'s share', 2);
          if (v.sisters) add(v.sisters === 1 ? 'Full sister' : 'Full sisters (' + v.sisters + ')', v.sisters, null, 'The remainder, a sister taking half a brother\'s share', 1);
        } else if (!blocked && v.sisters) {
          var sl = v.sisters === 1 ? 'Full sister' : 'Full sisters (' + v.sisters + ')';
          if (G) add(sl, v.sisters, null, 'The remainder, as sisters inherit alongside daughters', 1);
          else add(sl, v.sisters, v.sisters === 1 ? Fr(1, 2) : Fr(2, 3), v.sisters === 1 ? '1/2, as an only sister' : '2/3 shared, as two or more sisters');
        }
        if (!heirs.length) fail('Add at least one heir.');
  
        var F = heirs.reduce(function (s, h) { return h.fard ? fadd(s, h.fard) : s; }, Fr(0, 1)), method = 'Shares add up exactly';
        if (fval(F) > 1) {
          heirs.forEach(function (h) { if (h.fard) h.share = fdiv(h.fard, F); });
          method = 'Awl: fixed shares came to ' + ftxt(F) + ', so each was reduced in proportion';
        } else {
          heirs.forEach(function (h) { if (h.fard) h.share = h.fard; });
          var rest = fsub(Fr(1, 1), F), asaba = heirs.filter(function (h) { return h.aw; });
          if (rest.n > 0 && asaba.length) {
            var units = asaba.reduce(function (s, h) { return s + h.aw * h.count; }, 0);
            asaba.forEach(function (h) { h.share = fadd(h.share, fmul(rest, Fr(h.aw * h.count, units))); });
            method = 'Fixed shares first, then the remainder to the residuary heirs';
          } else if (rest.n > 0) {
            var rr = heirs.filter(function (h) { return !h.spouse; });
            if (!rr.length) rr = heirs;
            var base = rr.reduce(function (s, h) { return fadd(s, h.fard); }, Fr(0, 1));
            rr.forEach(function (h) { h.share = fadd(h.share, fmul(rest, fdiv(h.fard, base))); });
            method = rr[0].spouse ? 'Radd: the spouse is the only heir, so the remainder returns to the spouse' : 'Radd: the remainder of ' + ftxt(rest) + ' returns to the heirs other than the spouse, in proportion';
          }
        }
        return { primary: ['Estate shared between heirs', money(pool)],
          items: [['Estate after debts and funeral costs', money(net)], ['Bequest paid' + (v.will > net / 3 ? ' (capped at one third)' : ''), money(bequest)], ['How the shares were worked out', method]],
          note: 'Covers spouses, children, parents and full siblings under the shared Sunni rules. Grandparents, grandchildren and half-siblings are not included, so ask a qualified scholar to confirm any real estate division.',
          table: { head: ['Heir', 'Share', 'Amount', 'Each person gets', 'Rule'], rows: heirs.map(function (h) {
            return [h.label, ftxt(h.share), money(fval(h.share) * pool), h.count > 1 ? money(fval(h.share) * pool / h.count) : '-', h.rule];
          }) } };
      }
    };
  
    calcs['islamic-mortgage'] = {
      fields: [
        { id: 'price', label: 'Property price', value: 300000, pre: 'cur', min: 1 },
        { id: 'deposit', label: 'Deposit', value: 20, suf: '%', min: 0, max: 99 },
        { id: 'years', label: 'Term', value: 25, suf: 'years', min: 1, max: 40 },
        { id: 'rate', label: 'Rental rate', value: 5.2, suf: '%', min: 0 }
      ],
      compute: function (v) {
        var fin = v.price * (1 - v.deposit / 100), n = Math.round(v.years * 12), r = v.rate / 1200, p = pmt(fin, v.rate, n), bal = fin, rows = [], yr = 0, yb = 0, rent = 0;
        for (var m = 1; m <= n; m++) {
          var rt = bal * r, buy = p - rt; bal -= buy; yr += rt; yb += buy; rent += rt;
          if (m % 12 === 0 || m === n) {
            rows.push([String(Math.ceil(m / 12)), money(yr), money(yb), money(Math.max(bal, 0)), pct((v.price - Math.max(bal, 0)) / v.price * 100, 1)]);
            yr = 0; yb = 0;
          }
        }
        return { primary: ['Monthly payment', money(p)],
          items: [['Finance amount (the bank\'s share)', money(fin)], ['Your share at the start', pct(v.deposit, 1)], ['First month: rent', money(fin * r)], ['First month: buying more of the home', money(p - fin * r)],
            ['Total rent paid', money(rent)], ['Total of ' + n + ' payments', money(p * n)]],
          note: 'This models a diminishing musharakah home purchase plan with equal monthly payments. Rental rates are usually reviewed over the term, and some providers split payments differently, so check your provider\'s illustration.',
          table: { head: ['Year', 'Rent paid', 'Share bought', 'Bank\'s share left', 'You own'], rows: rows } };
      }
    };
  
    var HIJRI_MONTHS = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhu al-Qadah', 'Dhu al-Hijjah'];
    var hijriFmt;
    function toHijri(d) {
      if (!hijriFmt) hijriFmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' });
      var o = {};
      hijriFmt.formatToParts(d).forEach(function (p) { if (p.type === 'year' || p.type === 'month' || p.type === 'day') o[p.type] = parseInt(p.value, 10); });
      return { y: o.year, m: o.month, d: o.day };
    }
    function fromHijri(y, m, d) {
      var guess = Date.UTC(622, 6, 16) + Math.round((y - 1) * 354.367 + (m - 1) * 29.53 + d - 1) * 864e5;
      for (var k = 0; k <= 40; k++) {
        for (var s = -1; s <= 1; s += 2) {
          var t = new Date(guess + s * k * 864e5), h = toHijri(t);
          if (h.y === y && h.m === m && h.d === d) return t;
        }
      }
      return null;
    }
    function hijriText(h) { return [nf(h.d, 0) + ' ' + T(HIJRI_MONTHS[h.m - 1]) + ' ' + h.y + ' AH']; }
    function nextHijri(from, m, d) {
      var h = toHijri(from), t = fromHijri(h.y, m, d);
      return t && t >= from ? t : fromHijri(h.y + 1, m, d);
    }
    calcs.hijri = {
      fields: [
        { id: 'mode', label: 'Convert', type: 'select', options: [['g2h', 'Gregorian to Hijri'], ['h2g', 'Hijri to Gregorian']] },
        { id: 'gdate', label: 'Gregorian date', type: 'date', value: function () { return iso(today()); }, show: function (v) { return v.mode === 'g2h'; } },
        { id: 'hd', label: 'Hijri day', value: 1, min: 1, max: 30, show: function (v) { return v.mode === 'h2g'; } },
        { id: 'hm', label: 'Hijri month', type: 'select', value: '9', options: HIJRI_MONTHS.map(function (n, i) { return [String(i + 1), (i + 1) + '. ' + n]; }), show: function (v) { return v.mode === 'h2g'; } },
        { id: 'hy', label: 'Hijri year', value: function () { try { return toHijri(today()).y; } catch (e) { return 1448; } }, suf: 'AH', min: 1343, max: 1500, show: function (v) { return v.mode === 'h2g'; } }
      ],
      compute: function (v) {
        var g;
        if (v.mode === 'h2g') {
          if (v.hd !== Math.floor(v.hd) || v.hy !== Math.floor(v.hy)) fail('Enter a whole day and year.');
          g = fromHijri(v.hy, +v.hm, v.hd);
          if (!g) fail(tf('{a} {b} has only 29 days in the Umm al-Qura calendar.', { a: T(HIJRI_MONTHS[+v.hm - 1]), b: v.hy }));
        } else {
          g = D(v.gdate); if (!g) fail('Enter a date.');
          if (g.getUTCFullYear() < 1924 || g.getUTCFullYear() > 2076) fail('Enter a date between 1924 and 2076.');
        }
        var h = toHijri(g), ram = nextHijri(g, 9, 1), fitr = nextHijri(g, 10, 1), adha = nextHijri(g, 12, 10);
        return { primary: v.mode === 'h2g' ? ['Gregorian date', fd(g)] : ['Hijri date', hijriText(h)],
          items: [[v.mode === 'h2g' ? 'Hijri date' : 'Gregorian date', v.mode === 'h2g' ? hijriText(h) : fd(g)], ['Islamic month', nf(h.m, 0) + ' (' + T(HIJRI_MONTHS[h.m - 1]) + ')'],
            ['Next 1 Ramadan', fd(ram)], ['Next Eid al-Fitr', fd(fitr)], ['Next Eid al-Adha', fd(adha)], ['Days from this date to Ramadan', nf(dayDiff(g, ram), 0)]],
          note: 'Uses the Umm al-Qura calendar of Saudi Arabia. Where months start with a local moon sighting, dates can differ by a day or two.' };
      }
    };
  
    /* ---------- more financial ---------- */
    calcs.tip = {
      fields: [
        { id: 'bill', label: 'Bill amount', value: 60, pre: 'cur', min: 0 },
        { id: 'tip', label: 'Tip', value: 15, suf: '%', min: 0 },
        { id: 'people', label: 'Number of people', value: 2, min: 1 }
      ],
      compute: function (v) {
        var tip = v.bill * v.tip / 100, total = v.bill + tip, n = Math.max(1, Math.round(v.people));
        return { primary: ['Total with tip', money(total)],
          items: [['Tip amount', money(tip)], ['Each person pays', money(total / n)], ['Tip per person', money(tip / n)]],
          table: { head: ['Tip', 'Tip amount', 'Total'], rows: [10, 12.5, 15, 18, 20, 25].map(function (p) { return [pct(p, 1), money(v.bill * p / 100), money(v.bill * (1 + p / 100))]; }) } };
      }
    };
  
    calcs.discount = {
      fields: [
        { id: 'price', label: 'Original price', value: 80, pre: 'cur', min: 0 },
        { id: 'off', label: 'Discount', value: 25, suf: '%', min: 0, max: 100 },
        { id: 'extra', label: 'Extra discount on the sale price', value: 0, suf: '%', opt: true, max: 100 },
        { id: 'tax', label: 'Sales tax', value: 0, suf: '%', opt: true }
      ],
      compute: function (v) {
        var sale = v.price * (1 - v.off / 100) * (1 - v.extra / 100), tax = sale * v.tax / 100;
        return { primary: ['Price after discount', money(sale + tax)],
          items: [['You save', money(v.price - sale)], ['Total discount', pct(v.price ? (v.price - sale) / v.price * 100 : 0)], ['Sale price before tax', money(sale)], ['Sales tax', money(tax)]] };
      }
    };
  
    calcs.vat = {
      fields: [
        { id: 'mode', label: 'Amount entered', type: 'select', options: [['add', 'Excludes VAT (add VAT)'], ['remove', 'Includes VAT (remove VAT)']] },
        { id: 'amount', label: 'Amount', value: 100, pre: 'cur', min: 0 },
        { id: 'rate', label: 'VAT rate', value: 20, suf: '%', min: 0 }
      ],
      compute: function (v) {
        var net = v.mode === 'add' ? v.amount : v.amount / (1 + v.rate / 100), vat = net * v.rate / 100;
        return { primary: v.mode === 'add' ? ['Price including VAT', money(net + vat)] : ['Price excluding VAT', money(net)],
          items: [['Net amount (excluding VAT)', money(net)], ['VAT', money(vat)], ['Gross amount (including VAT)', money(net + vat)]] };
      }
    };
  
    calcs.inflation = {
      fields: [
        { id: 'amount', label: 'Amount today', value: 1000, pre: 'cur', min: 0 },
        { id: 'rate', label: 'Inflation rate per year', value: 3, suf: '%', min: -50 },
        { id: 'years', label: 'Number of years', value: 10, suf: 'years', min: 0, max: 200 }
      ],
      compute: function (v) {
        var f = Math.pow(1 + v.rate / 100, v.years);
        return { primary: ['Cost in ' + nf(v.years) + ' years', money(v.amount * f)],
          items: [['Buying power of today\'s amount by then', money(v.amount / f)], ['Total price rise', pct((f - 1) * 100)], ['Buying power lost', pct((1 - 1 / f) * 100)]],
          note: 'Uses the rate you enter for every year. Real inflation changes from year to year.' };
      }
    };
  
    calcs['credit-card-payoff'] = {
      fields: [
        { id: 'mode', label: 'Work out', type: 'select', options: [['time', 'Time to pay off with a fixed payment'], ['pay', 'Payment needed to pay off by a deadline']] },
        { id: 'balance', label: 'Card balance', value: 5000, pre: 'cur', min: 0.01 },
        { id: 'apr', label: 'Interest rate (APR)', value: 22.9, suf: '%', min: 0 },
        { id: 'pay', label: 'Monthly payment', value: 150, pre: 'cur', min: 0.01, show: function (v) { return v.mode === 'time'; } },
        { id: 'months', label: 'Pay off within', value: 24, suf: 'months', min: 1, show: function (v) { return v.mode === 'pay'; } }
      ],
      compute: function (v) {
        var r = v.apr / 1200;
        if (v.mode === 'pay') {
          var n = Math.round(v.months), p = pmt(v.balance, v.apr, n);
          return { primary: ['Monthly payment needed', money(p)], items: [['Total paid', money(p * n)], ['Total interest', money(p * n - v.balance)]] };
        }
        if (v.pay <= v.balance * r) fail(tf('That payment does not cover the monthly interest of {a}, so the balance would never be paid off.', { a: money(v.balance * r) }));
        var m = r === 0 ? v.balance / v.pay : -Math.log(1 - v.balance * r / v.pay) / Math.log(1 + r), whole = Math.ceil(m - 1e-9);
        return { primary: ['Time to pay off', [plural(Math.floor(whole / 12), 'year'), plural(whole % 12, 'month')]],
          items: [['Number of payments', nf(whole, 0)], ['Total paid', money(v.pay * m)], ['Total interest', money(v.pay * m - v.balance)]],
          note: 'Assumes no new spending on the card and a fixed interest rate.' };
      }
    };
  
    calcs['savings-goal'] = {
      fields: [
        { id: 'goal', label: 'Savings goal', value: 20000, pre: 'cur', min: 0.01 },
        { id: 'have', label: 'Saved so far', value: 2000, pre: 'cur', opt: true, min: 0 },
        { id: 'rate', label: 'Interest rate per year', value: 4, suf: '%', min: 0 },
        { id: 'years', label: 'Time to reach the goal', value: 5, suf: 'years', min: 0.1, max: 100 }
      ],
      compute: function (v) {
        var n = Math.round(v.years * 12), r = v.rate / 1200, g = Math.pow(1 + r, n), grown = v.have * g, gap = v.goal - grown;
        if (gap <= 0) return { primary: ['Monthly saving needed', money(0)], items: [['Your current savings will grow to', money(grown)]], note: 'Your current savings reach the goal through interest alone.' };
        var p = r === 0 ? gap / n : gap * r / (g - 1), paid = v.have + p * n;
        return { primary: ['Monthly saving needed', money(p)],
          items: [['Number of monthly deposits', nf(n, 0)], ['Total you pay in', money(paid)], ['Interest earned', money(v.goal - paid)], ['Weekly saving needed', money(p * 12 / 52)]] };
      }
    };
  
    calcs.roi = {
      fields: [
        { id: 'cost', label: 'Amount invested', value: 10000, pre: 'cur', min: 0.01 },
        { id: 'value', label: 'Amount returned', value: 13500, pre: 'cur', min: 0 },
        { id: 'years', label: 'Time held (optional)', value: 3, suf: 'years', opt: true, min: 0 }
      ],
      compute: function (v) {
        var gain = v.value - v.cost, items = [[gain >= 0 ? 'Profit' : 'Loss', money(Math.abs(gain))], ['Return multiple', nf(v.value / v.cost, 2) + 'x']];
        if (v.years > 0) items.push(['Annualized return', pct((Math.pow(v.value / v.cost, 1 / v.years) - 1) * 100)]);
        return { primary: ['Return on investment', pct(gain / v.cost * 100)], items: items };
      }
    };
  
    calcs.margin = {
      fields: [
        { id: 'mode', label: 'I know', type: 'select', options: [['price', 'Cost and selling price'], ['margin', 'Cost and the margin I want'], ['markup', 'Cost and the markup I want']] },
        { id: 'cost', label: 'Cost', value: 60, pre: 'cur', min: 0 },
        { id: 'price', label: 'Selling price', value: 100, pre: 'cur', min: 0.01, show: function (v) { return v.mode === 'price'; } },
        { id: 'margin', label: 'Profit margin', value: 40, suf: '%', max: 99.99, show: function (v) { return v.mode === 'margin'; } },
        { id: 'markup', label: 'Markup', value: 50, suf: '%', min: 0, show: function (v) { return v.mode === 'markup'; } }
      ],
      compute: function (v) {
        var price = v.mode === 'price' ? v.price : v.mode === 'margin' ? v.cost / (1 - v.margin / 100) : v.cost * (1 + v.markup / 100), profit = price - v.cost;
        return { primary: v.mode === 'price' ? ['Profit margin', pct(profit / price * 100)] : ['Selling price', money(price)],
          items: [['Profit', money(profit)], ['Profit margin', pct(profit / price * 100)], ['Markup', v.cost ? pct(profit / v.cost * 100) : '-'], ['Selling price', money(price)]] };
      }
    };
  
    /* ---------- more health ---------- */
    var AGE = { id: 'age', label: 'Age', value: 30, suf: 'years', min: 15, max: 100 };
    calcs.tdee = {
      fields: [AGE, SEX, UNITS].concat(heightF(175, 5, 9), weightF(70, 155), [ACTIVITY]),
      compute: function (v) {
        var bmr = mifflin(v), tdee = bmr * +v.act;
        return { primary: ['TDEE', nf(tdee, 0) + ' kcal/day'],
          items: [['Basal metabolic rate (BMR)', nf(bmr, 0) + ' kcal/day'], ['Calories burned through activity', nf(tdee - bmr, 0) + ' kcal/day'], ['Per week', nf(tdee * 7, 0) + ' kcal']],
          table: { head: ['Activity level', 'Calories per day'], rows: ACTIVITY.options.map(function (o) { return [o[1], nf(bmr * +o[0], 0) + ' kcal']; }) } };
      }
    };
  
    calcs.macro = {
      fields: [AGE, SEX, UNITS].concat(heightF(175, 5, 9), weightF(70, 155), [ACTIVITY,
        { id: 'goal', label: 'Goal', type: 'select', value: '1', options: [['0.8', 'Lose weight (20% fewer calories)'], ['1', 'Maintain weight'], ['1.1', 'Gain muscle (10% more calories)']] },
        { id: 'split', label: 'Diet style', type: 'select', options: [['30|40|30', 'Balanced (30% protein, 40% carbs, 30% fat)'], ['40|30|30', 'High protein (40% protein, 30% carbs, 30% fat)'], ['30|20|50', 'Low carb (30% protein, 20% carbs, 50% fat)'], ['20|55|25', 'High carb (20% protein, 55% carbs, 25% fat)']] }]),
      compute: function (v) {
        var kcal = mifflin(v) * +v.act * +v.goal, s = v.split.split('|').map(Number), g = [kcal * s[0] / 400, kcal * s[1] / 400, kcal * s[2] / 900];
        return { primary: ['Daily calories', nf(kcal, 0) + ' kcal'],
          items: [['Protein', nf(g[0], 0) + ' g'], ['Carbohydrates', nf(g[1], 0) + ' g'], ['Fat', nf(g[2], 0) + ' g'], ['Protein per kg of body weight', nf(g[0] / wKg(v), 1) + ' g']],
          table: { head: ['Per meal', 'Protein', 'Carbohydrates', 'Fat'], rows: [3, 4, 5].map(function (n) { return [n + ' meals a day', nf(g[0] / n, 0) + ' g', nf(g[1] / n, 0) + ' g', nf(g[2] / n, 0) + ' g']; }) },
          note: 'Protein and carbohydrates have 4 kcal per gram and fat has 9 kcal per gram.' };
      }
    };
  
    calcs.ovulation = {
      fields: [
        { id: 'lmp', label: 'First day of last period', type: 'date', value: function () { return iso(addDays(today(), -10)); } },
        { id: 'cycle', label: 'Average cycle length', value: 28, suf: 'days', min: 20, max: 45 }
      ],
      compute: function (v) {
        var lmp = D(v.lmp); if (!lmp) fail('Enter the first day of your last period.');
        var ov = addDays(lmp, v.cycle - 14), next = addDays(lmp, v.cycle);
        return { primary: ['Estimated ovulation', fd(ov)],
          items: [['Fertile window starts', fd(addDays(ov, -5))], ['Fertile window ends', fd(addDays(ov, 1))], ['Next period expected', fd(next)],
            ['Earliest reliable pregnancy test', fd(next)], ['Due date if you conceive this cycle', fd(addDays(ov, 266))]],
          note: 'Ovulation usually happens about 14 days before the next period. Cycles vary, so treat these dates as a guide and not as contraception.' };
      }
    };
  
    calcs['water-intake'] = {
      fields: [UNITS].concat(weightF(70, 155), [
        { id: 'exercise', label: 'Exercise per day', value: 30, suf: 'min', opt: true, min: 0 },
        { id: 'climate', label: 'Climate', type: 'select', options: [['0', 'Temperate'], ['0.5', 'Hot or humid']] }]),
      compute: function (v) {
        var l = wKg(v) * 0.033 + v.exercise / 30 * 0.35 + +v.climate;
        return { primary: ['Water per day', isUS(v) ? nf(l / 0.0295735295625, 0) + ' fl oz' : nf(l, 1) + ' liters'],
          items: [['Liters', nf(l, 2)], ['US fluid ounces', nf(l / 0.0295735295625, 0)], ['Glasses (250 ml)', nf(l / 0.25, 0)], ['Standard bottles (500 ml)', nf(l / 0.5, 1)]],
          note: 'Based on 33 ml per kg of body weight plus 350 ml for every 30 minutes of exercise. Food and other drinks count toward the total.' };
      }
    };
  
    calcs['heart-rate'] = {
      fields: [
        { id: 'age', label: 'Age', value: 30, suf: 'years', min: 5, max: 110 },
        { id: 'rest', label: 'Resting heart rate', value: 60, suf: 'bpm', min: 25, max: 120 }
      ],
      compute: function (v) {
        var max = 220 - v.age, hrr = max - v.rest;
        if (hrr <= 0) fail('Resting heart rate must be lower than your maximum heart rate.');
        var z = [['Zone 1: very light (50% to 60%)', 0.5, 0.6], ['Zone 2: light, fat burning (60% to 70%)', 0.6, 0.7], ['Zone 3: moderate, aerobic (70% to 80%)', 0.7, 0.8], ['Zone 4: hard, threshold (80% to 90%)', 0.8, 0.9], ['Zone 5: maximum (90% to 100%)', 0.9, 1]];
        return { primary: ['Maximum heart rate', nf(max, 0) + ' bpm'],
          items: [['Heart rate reserve', nf(hrr, 0) + ' bpm'], ['Maximum by the Tanaka formula', nf(208 - 0.7 * v.age, 0) + ' bpm']],
          table: { head: ['Training zone', 'Heart rate'], rows: z.map(function (r) { return [r[0], nf(v.rest + hrr * r[1], 0) + ' to ' + nf(v.rest + hrr * r[2], 0) + ' bpm']; }) },
          note: 'Zones use the Karvonen method, which takes your resting heart rate into account.' };
      }
    };
  
    calcs['one-rep-max'] = {
      fields: [
        { id: 'weight', label: 'Weight lifted', value: 100, min: 0.1 },
        { id: 'reps', label: 'Repetitions', value: 5, min: 1, max: 15 }
      ],
      compute: function (v) {
        var r = Math.round(v.reps), ep = r === 1 ? v.weight : v.weight * (1 + r / 30), br = v.weight * 36 / (37 - r), avg = (ep + br) / 2;
        return { primary: ['Estimated one-rep max', nf(avg, 1)],
          items: [['Epley formula', nf(ep, 1)], ['Brzycki formula', nf(br, 1)]],
          table: { head: ['Percent of 1RM', 'Weight lifted', 'Typical reps'], rows: [[100, 1], [95, 2], [90, 4], [85, 6], [80, 8], [75, 10], [70, 12], [65, 15], [60, 18]].map(function (p) { return [p[0] + '%', nf(avg * p[0] / 100, 1), String(p[1])]; }) },
          note: 'Results are in the same unit you enter. Estimates are most reliable for sets of 10 reps or fewer.' };
      }
    };
  
    function clock(mins) { return new Date(Date.UTC(2000, 0, 1, 0, ((mins % 1440) + 1440) % 1440)).toLocaleTimeString(NLOC, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }); }
    calcs.sleep = {
      fields: [
        { id: 'mode', label: 'I want to', type: 'select', options: [['wake', 'Wake up at a set time'], ['bed', 'Go to bed at a set time']] },
        { id: 'time', label: 'Time', type: 'time', value: '07:00' },
        { id: 'fall', label: 'Time to fall asleep', value: 15, suf: 'min', opt: true, min: 0 }
      ],
      compute: function (v) {
        var t = tm(v.time); if (isNaN(t)) fail('Enter a time.');
        var wake = v.mode === 'wake', rows = [6, 5, 4, 3].map(function (c) {
          return [clock(wake ? t - c * 90 - v.fall : t + c * 90 + v.fall), c + ' cycles', nf(c * 1.5, 1) + ' hours'];
        });
        return { primary: [wake ? 'Best time to go to bed' : 'Best time to wake up', rows[1][0]],
          table: { head: [wake ? 'Go to bed at' : 'Wake up at', 'Sleep cycles', 'Sleep'], rows: rows },
          note: 'A sleep cycle lasts about 90 minutes. Waking at the end of a cycle feels easier than waking in the middle of one. Most adults need 5 or 6 cycles.' };
      }
    };
  
    /* ---------- more math ---------- */
    function numList(text) {
      var parts = String(text).split(/[\s,;]+/).filter(Boolean), xs = parts.map(Number);
      if (!xs.length) fail('Enter at least one number.');
      if (xs.some(isNaN)) fail(tf('"{a}" is not a number.', { a: parts[xs.findIndex(isNaN)] }));
      return xs;
    }
    calcs.average = {
      fields: [{ id: 'data', label: 'Numbers (separate with commas, spaces or new lines)', type: 'textarea', value: '4, 8, 15, 16, 23, 42, 8' }],
      compute: function (v) {
        var xs = numList(v.data), n = xs.length, sum = xs.reduce(function (s, x) { return s + x; }, 0), so = xs.slice().sort(function (a, b) { return a - b; });
        var median = n % 2 ? so[(n - 1) / 2] : (so[n / 2 - 1] + so[n / 2]) / 2, count = {}, top = 0;
        xs.forEach(function (x) { count[x] = (count[x] || 0) + 1; top = Math.max(top, count[x]); });
        var modes = Object.keys(count).filter(function (k) { return count[k] === top; }).map(Number).sort(function (a, b) { return a - b; });
        var items = [['Median', nf(median, 6)], ['Mode', top > 1 ? modes.map(function (m) { return nf(m, 6); }).join(', ') : 'No mode (no value repeats)'],
          ['Range', nf(so[n - 1] - so[0], 6)], ['Sum', nf(sum, 6)], ['Count', nf(n, 0)], ['Smallest and largest', nf(so[0], 6) + ' and ' + nf(so[n - 1], 6)]];
        if (so[0] > 0) items.push(['Geometric mean', nf(Math.exp(xs.reduce(function (s, x) { return s + Math.log(x); }, 0) / n), 6)]);
        return { primary: ['Mean (average)', nf(sum / n, 6)], items: items };
      }
    };
  
    calcs.ratio = {
      fields: [
        { id: 'mode', label: 'Calculation', type: 'select', options: [['simplify', 'Simplify a ratio A : B'], ['solve', 'Find the missing value in A : B = C : X'], ['split', 'Share an amount in the ratio A : B']] },
        { id: 'a', label: 'A', value: 12, min: 1e-9 }, { id: 'b', label: 'B', value: 18, min: 1e-9 },
        { id: 'c', label: 'C', value: 30, show: function (v) { return v.mode === 'solve'; } },
        { id: 'total', label: 'Amount to share', value: 500, show: function (v) { return v.mode === 'split'; } }
      ],
      compute: function (v) {
        if (v.mode === 'solve') return { primary: ['X', nf(v.b * v.c / v.a, 6)], items: [['Proportion', nf(v.a, 6) + ' : ' + nf(v.b, 6) + ' = ' + nf(v.c, 6) + ' : ' + nf(v.b * v.c / v.a, 6)]] };
        if (v.mode === 'split') return { primary: ['Shares', nf(v.total * v.a / (v.a + v.b), 2) + ' and ' + nf(v.total * v.b / (v.a + v.b), 2)], items: [['One part is worth', nf(v.total / (v.a + v.b), 6)], ['Total parts', nf(v.a + v.b, 6)]] };
        var k = 1; while ((!Number.isInteger(+(v.a * k).toFixed(9)) || !Number.isInteger(+(v.b * k).toFixed(9))) && k < 1e6) k *= 10;
        var a = Math.round(v.a * k), b = Math.round(v.b * k), g = gcd(a, b);
        return { primary: ['Simplified ratio', a / g + ' : ' + b / g],
          items: [['As 1 : n', '1 : ' + nf(v.b / v.a, 4)], ['As n : 1', nf(v.a / v.b, 4) + ' : 1'], ['A as a share of the total', pct(v.a / (v.a + v.b) * 100)], ['B as a share of the total', pct(v.b / (v.a + v.b) * 100)]] };
      }
    };
  
    calcs.quadratic = {
      fields: [{ id: 'a', label: 'a (coefficient of x²)', value: 1 }, { id: 'b', label: 'b (coefficient of x)', value: -3 }, { id: 'c', label: 'c (constant)', value: 2 }],
      compute: function (v) {
        if (v.a === 0) fail('a cannot be zero, because the equation would not be quadratic.');
        var d = v.b * v.b - 4 * v.a * v.c, vx = -v.b / (2 * v.a), roots, kind;
        if (d > 0) { var s = Math.sqrt(d), r1 = (-v.b - s) / (2 * v.a), r2 = (-v.b + s) / (2 * v.a); roots = 'x = ' + nf(Math.min(r1, r2), 6) + ' or x = ' + nf(Math.max(r1, r2), 6); kind = 'Two real roots'; }
        else if (d === 0) { roots = 'x = ' + nf(vx, 6); kind = 'One repeated real root'; }
        else { var im = Math.sqrt(-d) / (2 * Math.abs(v.a)); roots = 'x = ' + nf(vx, 6) + ' ± ' + nf(im, 6) + 'i'; kind = 'Two complex roots'; }
        return { primary: ['Roots', roots],
          items: [['Discriminant (b² − 4ac)', nf(d, 6)], ['Type of roots', kind], ['Vertex', '(' + nf(vx, 6) + ', ' + nf(v.c - v.b * v.b / (4 * v.a), 6) + ')'], ['Axis of symmetry', 'x = ' + nf(vx, 6)], ['Opens', v.a > 0 ? 'Upward' : 'Downward']] };
      }
    };
  
    calcs.circle = {
      fields: [
        { id: 'known', label: 'I know the', type: 'select', options: [['r', 'Radius'], ['d', 'Diameter'], ['c', 'Circumference'], ['a', 'Area']] },
        { id: 'x', label: 'Value', value: 5, min: 1e-12 }
      ],
      compute: function (v) {
        var r = v.known === 'r' ? v.x : v.known === 'd' ? v.x / 2 : v.known === 'c' ? v.x / (2 * Math.PI) : Math.sqrt(v.x / Math.PI);
        return { primary: ['Area', nf(Math.PI * r * r, 6)], items: [['Radius', nf(r, 6)], ['Diameter', nf(2 * r, 6)], ['Circumference', nf(2 * Math.PI * r, 6)], ['Area in terms of π', nf(r * r, 6) + 'π']] };
      }
    };
  
    calcs.pythagorean = {
      fields: [
        { id: 'mode', label: 'Find', type: 'select', options: [['c', 'The hypotenuse (c)'], ['a', 'A missing leg (a)']] },
        { id: 'a', label: 'Leg a', value: 3, min: 1e-12, show: function (v) { return v.mode === 'c'; } },
        { id: 'b', label: 'Leg b', value: 4, min: 1e-12 },
        { id: 'c', label: 'Hypotenuse c', value: 5, min: 1e-12, show: function (v) { return v.mode === 'a'; } }
      ],
      compute: function (v) {
        var a = v.a, b = v.b, c = v.c;
        if (v.mode === 'c') c = Math.sqrt(a * a + b * b);
        else { if (c <= b) fail('The hypotenuse must be longer than the leg.'); a = Math.sqrt(c * c - b * b); }
        var A = Math.atan2(a, b) * 180 / Math.PI;
        return { primary: v.mode === 'c' ? ['Hypotenuse c', nf(c, 6)] : ['Leg a', nf(a, 6)],
          items: [['Sides a, b, c', [a, b, c].map(function (x) { return nf(x, 4); }).join(', ')], ['Area', nf(a * b / 2, 6)], ['Perimeter', nf(a + b + c, 6)],
            ['Angles', nf(A, 2) + '°, ' + nf(90 - A, 2) + '°, 90°'], ['Working', nf(a, 4) + '² + ' + nf(b, 4) + '² = ' + nf(c, 4) + '²']] };
      }
    };
  
    function primeFactors(n) { var f = [], p = 2; while (n > 1 && p * p <= n) { while (n % p === 0) { f.push(p); n /= p; } p += p === 2 ? 1 : 2; } if (n > 1) f.push(n); return f; }
    calcs['lcm-gcf'] = {
      fields: [{ id: 'data', label: 'Whole numbers (separate with commas or spaces)', type: 'textarea', value: '12, 18, 24' }],
      compute: function (v) {
        var xs = numList(v.data);
        if (xs.length < 2) fail('Enter at least two numbers.');
        if (xs.some(function (x) { return !Number.isInteger(x) || x < 1 || x > 1e9; })) fail('Use whole numbers from 1 to 1,000,000,000.');
        var g = xs.reduce(function (a, b) { return gcd(a, b); }), l = xs.reduce(function (a, b) { return a / gcd(a, b) * b; });
        if (!Number.isSafeInteger(l)) fail('The least common multiple is too large to show exactly.');
        return { primary: ['Greatest common factor (GCF)', nf(g, 0)], items: [['Least common multiple (LCM)', nf(l, 0)]],
          table: { head: ['Number', 'Prime factors'], rows: xs.slice(0, 20).map(function (x) { return [nf(x, 0), x === 1 ? '1' : primeFactors(x).join(' × ')]; }) } };
      }
    };
  
    calcs['number-base'] = {
      fields: [
        { id: 'value', label: 'Number', type: 'text', value: '255' },
        { id: 'from', label: 'Entered in', type: 'select', value: '10', options: [['2', 'Binary (base 2)'], ['8', 'Octal (base 8)'], ['10', 'Decimal (base 10)'], ['16', 'Hexadecimal (base 16)']] }
      ],
      compute: function (v) {
        var s = String(v.value).trim().replace(/^0[xXbBoO]/, '').replace(/[\s_]/g, ''), base = +v.from;
        var ok = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^\d+$/, 16: /^[0-9a-fA-F]+$/ }[base];
        if (!ok.test(s)) fail('That is not a valid whole number in the base you chose.');
        var n = parseInt(s, base);
        if (!Number.isSafeInteger(n)) fail('That number is too large. The limit is 9,007,199,254,740,991.');
        var bin = n.toString(2);
        return { primary: ['Decimal', String(n)], copy: true,
          items: [['Binary', bin.replace(/\B(?=(.{4})+$)/g, ' ')], ['Octal', n.toString(8)], ['Hexadecimal', n.toString(16).toUpperCase()], ['Number of bits', String(bin.length)]] };
      }
    };
  
    calcs.area = {
      fields: [
        { id: 'shape', label: 'Shape', type: 'select', options: [['rect', 'Rectangle or square'], ['tri', 'Triangle'], ['circle', 'Circle'], ['trap', 'Trapezoid'], ['ellipse', 'Ellipse'], ['para', 'Parallelogram']] },
        { id: 'len', label: 'Length', value: 8, min: 1e-12, show: function (v) { return v.shape === 'rect'; } },
        { id: 'wid', label: 'Width', value: 5, min: 1e-12, show: function (v) { return v.shape === 'rect'; } },
        { id: 'base', label: 'Base', value: 8, min: 1e-12, show: function (v) { return v.shape === 'tri' || v.shape === 'para'; } },
        { id: 'top', label: 'Top side', value: 5, min: 1e-12, show: function (v) { return v.shape === 'trap'; } },
        { id: 'bottom', label: 'Bottom side', value: 9, min: 1e-12, show: function (v) { return v.shape === 'trap'; } },
        { id: 'h', label: 'Height', value: 5, min: 1e-12, show: function (v) { return v.shape === 'tri' || v.shape === 'trap' || v.shape === 'para'; } },
        { id: 'r', label: 'Radius', value: 5, min: 1e-12, show: function (v) { return v.shape === 'circle'; } },
        { id: 'ra', label: 'Semi-major axis', value: 6, min: 1e-12, show: function (v) { return v.shape === 'ellipse'; } },
        { id: 'rb', label: 'Semi-minor axis', value: 4, min: 1e-12, show: function (v) { return v.shape === 'ellipse'; } }
      ],
      compute: function (v) {
        var s = v.shape, a, f, items = [];
        if (s === 'rect') { a = v.len * v.wid; f = 'length × width'; items.push(['Perimeter', nf(2 * (v.len + v.wid), 6)], ['Diagonal', nf(Math.sqrt(v.len * v.len + v.wid * v.wid), 6)]); }
        else if (s === 'tri') { a = v.base * v.h / 2; f = '½ × base × height'; }
        else if (s === 'para') { a = v.base * v.h; f = 'base × height'; }
        else if (s === 'circle') { a = Math.PI * v.r * v.r; f = 'π × radius²'; items.push(['Circumference', nf(2 * Math.PI * v.r, 6)]); }
        else if (s === 'trap') { a = (v.top + v.bottom) / 2 * v.h; f = '½ × (top + bottom) × height'; }
        else { a = Math.PI * v.ra * v.rb; f = 'π × semi-major × semi-minor'; }
        return { primary: ['Area', nf(a, 6)], items: [['Formula', f]].concat(items), note: 'The area is in square units of whatever unit you measured in.' };
      }
    };
  
    /* ---------- more everyday ---------- */
    calcs['fuel-cost'] = {
      fields: [
        { id: 'sys', label: 'Units', type: 'select', value: function () { return REGION === 'US' ? 'us' : REGION === 'GB' ? 'uk' : 'metric'; }, options: [['us', 'US (miles, US gallons)'], ['uk', 'UK (miles, mpg, price per liter)'], ['metric', 'Metric (km, liters)']] },
        { id: 'dist', label: 'Trip distance', value: 300, suf: function (v) { return v.sys === 'metric' ? 'km' : 'miles'; }, min: 0 },
        { id: 'eff', label: 'Fuel economy', value: function () { return REGION === 'US' ? 30 : REGION === 'GB' ? 45 : 7; }, suf: function (v) { return v.sys === 'metric' ? 'L/100 km' : 'mpg'; }, min: 0.01 },
        { id: 'price', label: 'Fuel price', value: function () { return REGION === 'US' ? 3.5 : 1.5; }, pre: 'cur', suf: function (v) { return v.sys === 'us' ? 'per gallon' : 'per liter'; }, min: 0 },
        { id: 'people', label: 'People sharing the cost', value: 1, min: 1 }
      ],
      compute: function (v) {
        var liters = v.sys === 'metric' ? v.dist * v.eff / 100 : v.dist / v.eff * (v.sys === 'us' ? 3.785411784 : 4.54609);
        var cost = v.sys === 'us' ? v.dist / v.eff * v.price : liters * v.price, unit = v.sys === 'metric' ? 'km' : 'mile';
        return { primary: ['Fuel cost for the trip', money(cost)],
          items: [['Fuel used', v.sys === 'us' ? nf(v.dist / v.eff, 2) + ' gallons' : nf(liters, 2) + ' liters'], ['Cost per ' + unit, money(v.dist ? cost / v.dist : 0)],
            ['Round trip', money(cost * 2)], ['Each person pays', money(cost / Math.max(1, Math.round(v.people)))]] };
      }
    };
  
    calcs['electricity-cost'] = {
      fields: [
        { id: 'watts', label: 'Power of the appliance', value: 1000, suf: 'watts', min: 0 },
        { id: 'hours', label: 'Hours used per day', value: 3, suf: 'hours', min: 0, max: 24 },
        { id: 'price', label: 'Electricity price per kWh', value: function () { return REGION === 'GB' ? 0.27 : 0.16; }, pre: 'cur', min: 0 }
      ],
      compute: function (v) {
        var kwh = v.watts / 1000 * v.hours, day = kwh * v.price;
        return { primary: ['Cost per month', money(day * 365 / 12)],
          items: [['Cost per day', money(day)], ['Cost per year', money(day * 365)], ['Energy per day', nf(kwh, 3) + ' kWh'], ['Energy per year', nf(kwh * 365, 0) + ' kWh'], ['Cost per hour of use', money(v.watts / 1000 * v.price)]] };
      }
    };
  
    calcs['square-footage'] = {
      fields: [
        { id: 'units', label: 'Units', type: 'select', value: unitDefault, options: [['us', 'Feet'], ['metric', 'Meters']] },
        { id: 'len', label: 'Length', value: 12, suf: function (v) { return isUS(v) ? 'ft' : 'm'; }, min: 0 },
        { id: 'wid', label: 'Width', value: 10, suf: function (v) { return isUS(v) ? 'ft' : 'm'; }, min: 0 },
        { id: 'qty', label: 'Number of areas this size', value: 1, min: 1 },
        { id: 'price', label: 'Price per square foot or meter (optional)', value: '', pre: 'cur', opt: true, min: 0 }
      ],
      compute: function (v) {
        var a = v.len * v.wid * v.qty, ft2 = isUS(v) ? a : a / 0.09290304, m2 = ft2 * 0.09290304;
        var items = [['Square feet', nf(ft2, 2)], ['Square meters', nf(m2, 2)], ['Square yards', nf(ft2 / 9, 2)], ['Acres', nf(ft2 / 43560, 4)], ['With 10% extra for waste', nf((isUS(v) ? ft2 : m2) * 1.1, 2)]];
        if (v.price > 0) items.push(['Cost', money(a * v.price)]);
        return { primary: ['Area', isUS(v) ? nf(ft2, 2) + ' sq ft' : nf(m2, 2) + ' m²'], items: items };
      }
    };
  
    calcs.paint = {
      fields: [
        { id: 'units', label: 'Units', type: 'select', value: unitDefault, options: [['us', 'US (feet, gallons)'], ['metric', 'Metric (meters, liters)']] },
        { id: 'len', label: 'Room length', value: function () { return US_UNITS ? 14 : 4.5; }, suf: function (v) { return isUS(v) ? 'ft' : 'm'; }, min: 0.01 },
        { id: 'wid', label: 'Room width', value: function () { return US_UNITS ? 12 : 3.5; }, suf: function (v) { return isUS(v) ? 'ft' : 'm'; }, min: 0.01 },
        { id: 'ht', label: 'Wall height', value: function () { return US_UNITS ? 8 : 2.4; }, suf: function (v) { return isUS(v) ? 'ft' : 'm'; }, min: 0.01 },
        { id: 'doors', label: 'Doors', value: 1, opt: true, min: 0 }, { id: 'windows', label: 'Windows', value: 2, opt: true, min: 0 },
        { id: 'coats', label: 'Coats', value: 2, min: 1 }
      ],
      compute: function (v) {
        var us = isUS(v), walls = 2 * (v.len + v.wid) * v.ht, open = v.doors * (us ? 21 : 1.9) + v.windows * (us ? 15 : 1.4), area = Math.max(walls - open, 0);
        var need = area * v.coats / (us ? 350 : 10), u = us ? ' sq ft' : ' m²';
        return { primary: ['Paint needed', us ? nf(need, 1) + ' gallons' : nf(need, 1) + ' liters'],
          items: [['Wall area to paint', nf(area, 1) + u], ['Total wall area', nf(walls, 1) + u], ['Doors and windows left out', nf(open, 1) + u], ['Ceiling area (not included)', nf(v.len * v.wid, 1) + u],
            [us ? 'Gallon cans to buy' : '2.5 liter cans to buy', nf(Math.ceil(us ? need : need / 2.5), 0)]],
          note: us ? 'Assumes one gallon covers 350 square feet per coat. Check the coverage on your paint can.' : 'Assumes one liter covers 10 square meters per coat. Check the coverage on your paint can.' };
      }
    };
  
    /* Japanese, Chinese and Thai do not put spaces between words, so ask the browser where they are. */
    function countWords(t) {
      if (/[\u0E00-\u0E7F\u3040-\u30FF\u3400-\u9FFF]/.test(t) && typeof Intl !== 'undefined' && Intl.Segmenter) {
        return Array.from(new Intl.Segmenter(LOC, { granularity: 'word' }).segment(t)).filter(function (x) { return x.isWordLike; }).length;
      }
      return (t.trim().match(/\S+/g) || []).length;
    }
    calcs['word-counter'] = {
      fields: [{ id: 'text', label: 'Type or paste your text', type: 'textarea', value: 'The quick brown fox jumps over the lazy dog. It was a bright cold day in April, and the clocks were striking thirteen.' }],
      compute: function (v) {
        var t = String(v.text), words = countWords(t), mins = function (m) { return m < 1 ? 'Less than 1 minute' : plural(Math.round(m), 'minute'); };
        return { primary: ['Words', nf(words, 0)],
          items: [['Characters', nf(t.length, 0)], ['Characters without spaces', nf(t.replace(/\s/g, '').length, 0)], ['Sentences', nf((t.match(/[^.!?。！？]+[.!?。！？]+/g) || (t.trim() ? [1] : [])).length, 0)],
            ['Paragraphs', nf(t.split(/\n\s*\n/).filter(function (p) { return p.trim(); }).length, 0)], ['Reading time', mins(words / 238)], ['Speaking time', mins(words / 130)]],
          note: 'Your text stays in your browser and is not sent anywhere.' };
      }
    };
  
    calcs['roman-numeral'] = {
      fields: [{ id: 'value', label: 'Number or Roman numeral', type: 'text', value: '2026' }],
      compute: function (v) {
        var s = String(v.value).trim().toUpperCase(), R = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
        var toRoman = function (n) { var o = ''; R.forEach(function (p) { while (n >= p[0]) { o += p[1]; n -= p[0]; } }); return o; };
        if (/^\d+$/.test(s)) {
          var n = +s; if (n < 1 || n > 3999) fail('Enter a whole number from 1 to 3999.');
          return { primary: ['Roman numeral', toRoman(n)], copy: true, items: [['Number', String(n)]] };
        }
        if (!/^[IVXLCDM]+$/.test(s)) fail('Enter a whole number from 1 to 3999, or a Roman numeral using the letters I, V, X, L, C, D and M.');
        var total = 0, i = 0;
        R.forEach(function (p) { while (s.substr(i, p[1].length) === p[1]) { total += p[0]; i += p[1].length; } });
        if (i !== s.length || toRoman(total) !== s) fail('That is not a valid Roman numeral. Did you mean ' + (total ? toRoman(total) : 'something else') + '?');
        return { primary: ['Number', String(total)], copy: true, items: [['Roman numeral', s]] };
      }
    };
  
    /* ---------- expression evaluator (scientific / basic) ---------- */
    var NAMES = ['asin', 'acos', 'atan', 'sqrt', 'cbrt', 'sin', 'cos', 'tan', 'log', 'abs', 'exp', 'ans', 'ln', 'pi', 'e'];
    function evalExpr(src, deg, ans) {
      var s = String(src).replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/\s+/g, '');
      var i = 0, k = deg ? Math.PI / 180 : 1;
      if (!s) fail('Enter a calculation.');
      function tidy(x) { return Math.abs(x) < 1e-15 ? 0 : x; }
      function fact(n) {
        if (n < 0 || !Number.isInteger(n)) fail('Factorial needs a whole number of 0 or more.');
        if (n > 170) return Infinity; var r = 1; for (var j = 2; j <= n; j++) r *= j; return r;
      }
      function expr() {
        var v = term();
        for (;;) { var c = s.charAt(i); if (c === '+') { i++; v += term(); } else if (c === '-') { i++; v -= term(); } else return v; }
      }
      function term() {
        var v = unary();
        for (;;) {
          var c = s.charAt(i);
          if (c === '*') { i++; v *= unary(); }
          else if (c === '/') { i++; v /= unary(); }
          else if (c && /[0-9.a-zA-Z(]/.test(c)) { v *= power(); }
          else return v;
        }
      }
      function unary() { var c = s.charAt(i); if (c === '-') { i++; return -unary(); } if (c === '+') { i++; return unary(); } return power(); }
      function power() { var b = postfix(); if (s.charAt(i) === '^') { i++; return Math.pow(b, unary()); } return b; }
      function postfix() {
        var v = primary();
        for (;;) { var c = s.charAt(i); if (c === '!') { i++; v = fact(v); } else if (c === '%') { i++; v /= 100; } else return v; }
      }
      function primary() {
        var c = s.charAt(i);
        if (c === '(') { i++; var v = expr(); if (s.charAt(i) === ')') i++; return v; }
        var m = /^(\d+\.?\d*|\.\d+)(E[+-]?\d+)?/.exec(s.slice(i));
        if (m) { i += m[0].length; return parseFloat(m[0]); }
        var rest = s.slice(i).toLowerCase(), name = NAMES.filter(function (n) { return rest.indexOf(n) === 0; })[0];
        if (!name) fail(i >= s.length ? 'The calculation is incomplete.' : tf('Unexpected "{a}".', { a: c }));
        i += name.length;
        if (name === 'pi') return Math.PI; if (name === 'e') return Math.E; if (name === 'ans') return ans || 0;
        if (s.charAt(i) !== '(') fail(tf('Use brackets after {a}, for example {a}(30).', { a: name }));
        i++; var x = expr(); if (s.charAt(i) === ')') i++;
        switch (name) {
          case 'sin': return tidy(Math.sin(x * k)); case 'cos': return tidy(Math.cos(x * k)); case 'tan': return tidy(Math.tan(x * k));
          case 'asin': return Math.asin(x) / k; case 'acos': return Math.acos(x) / k; case 'atan': return Math.atan(x) / k;
          case 'sqrt': return Math.sqrt(x); case 'cbrt': return Math.cbrt(x); case 'ln': return Math.log(x);
          case 'log': return Math.log10(x); case 'abs': return Math.abs(x); default: return Math.exp(x);
        }
      }
      var out = expr();
      if (i < s.length) fail(tf('Unexpected "{a}".', { a: s.charAt(i) }));
      if (isNaN(out)) fail('That calculation has no real result.');
      return isFinite(out) ? parseFloat(out.toPrecision(12)) : out;
    }
  
  
    return { calcs: calcs, evalExpr: evalExpr, convert: convert, CONV: CONV, V: V, fail: fail };
  }

  /* ---------- public API ---------- */

  function CalculatorError(message, field) {
    this.name = 'CalculatorError';
    this.message = message;
    this.field = field || null;
    if (Error.captureStackTrace) Error.captureStackTrace(this, CalculatorError);
  }
  CalculatorError.prototype = Object.create(Error.prototype);
  CalculatorError.prototype.constructor = CalculatorError;

  function createCalculator(options) {
    options = options || {};
    var e = build(options);
    var calcs = e.calcs;

    function info(id) {
      for (var i = 0; i < CATALOG.length; i++) if (CATALOG[i].id === id) return CATALOG[i];
      return null;
    }
    function spec(id) {
      var s = calcs[id];
      if ((!s && id !== 'scientific') || id === 'basic') throw new CalculatorError('Unknown calculator "' + id + '". Call list() to see every id.');
      if (!s && id === 'scientific') throw new CalculatorError('"scientific" is an expression calculator. Use evaluate(expression) instead.');
      if (s.custom) throw new CalculatorError('"' + id + '" is an expression calculator. Use evaluate(expression) instead.');
      return s;
    }
    function resolve(x, v) { return typeof x === 'function' ? x(v) : x; }
    function optionsOf(f, v) { return (resolve(f.options, v) || []).map(function (o) { return { value: o[0], label: o[1] }; }); }

    /* Fill in defaults in field order, so later defaults can depend on earlier choices. */
    function prepare(s, input) {
      var v = {};
      input = input || {};
      s.fields.forEach(function (f) {
        var t = f.type || 'number', has = Object.prototype.hasOwnProperty.call(input, f.id) && input[f.id] !== undefined && input[f.id] !== null && input[f.id] !== '';
        var x = has ? input[f.id] : resolve(f.value, v);
        if (t === 'number') x = (x === '' || x == null) ? NaN : Number(x);
        else if (t === 'select') {
          var opts = resolve(f.options, v) || [];
          x = x == null ? (opts[0] && opts[0][0]) : String(x);
          if (has && !opts.some(function (o) { return o[0] === x; })) {
            throw new CalculatorError('"' + f.id + '" must be one of: ' + opts.map(function (o) { return o[0]; }).join(', ') + '.', f.id);
          }
        } else if (t === 'check') x = has ? (x === true || x === 'true' || x === 1 || x === '1') : !!x;
        else if (t === 'rows') {
          if (!Array.isArray(x)) throw new CalculatorError('"' + f.id + '" must be an array.', f.id);
          x = x.map(function (r) {
            var o = {};
            f.cols.forEach(function (c) { var y = r ? r[c.id] : undefined; o[c.id] = (c.type || 'number') === 'number' ? (y === '' || y == null ? NaN : Number(y)) : (y == null ? '' : String(y)); });
            return o;
          });
        } else x = x == null ? '' : String(x);
        v[f.id] = x;
      });
      return v;
    }

    function validate(s, v) {
      s.fields.forEach(function (f) {
        if (f.show && !f.show(v)) return;
        if ((f.type || 'number') !== 'number') return;
        if (isNaN(v[f.id])) {
          if (f.opt) { v[f.id] = 0; return; }
          throw new CalculatorError('Enter a value for "' + f.label + '" (' + f.id + ').', f.id);
        }
        if (f.min != null && v[f.id] < f.min) throw new CalculatorError('"' + f.label + '" (' + f.id + ') must be ' + (f.min < 0.001 ? 'more than 0' : 'at least ' + f.min) + '.', f.id);
        if (f.max != null && v[f.id] > f.max) throw new CalculatorError('"' + f.label + '" (' + f.id + ') must be ' + f.max + ' or less.', f.id);
      });
    }

    function shape(id, v, r) {
      return {
        id: id,
        result: { label: r.primary[0], value: e.V(r.primary[1]) },
        details: (r.items || []).map(function (it) { return { label: it[0], value: e.V(it[1]) }; }),
        table: r.table ? { head: r.table.head.slice(), rows: r.table.rows.map(function (row) { return row.map(e.V); }) } : null,
        note: r.note || null,
        inputs: v,
        url: (info(id) || {}).url || null
      };
    }

    return {
      /** Every calculator with its inputs, defaults and options. */
      list: function () {
        return CATALOG.map(function (c) {
          var s = calcs[c.id];
          if (!s && c.id !== 'scientific') return null;
          if (!s || s.custom) return { id: c.id, title: c.title, category: c.category, description: c.description, url: c.url, kind: 'expression', inputs: [] };
          var v = prepare(s, {});
          return {
            id: c.id, title: c.title, category: c.category, description: c.description, url: c.url, kind: 'form',
            inputs: s.fields.map(function (f) {
              var t = f.type || 'number', o = { id: f.id, label: f.label, type: t, default: t === 'rows' ? v[f.id] : v[f.id] };
              if (t === 'select') o.options = optionsOf(f, v);
              if (f.pre === 'cur') o.unit = 'currency';
              else if (f.suf) o.unit = resolve(f.suf, v);
              if (f.min != null) o.min = f.min;
              if (f.max != null) o.max = f.max;
              if (f.opt) o.optional = true;
              if (f.show) o.conditional = true;
              if (t === 'rows') o.columns = f.cols.map(function (k) { return { id: k.id, label: k.label, type: k.type || 'number' }; });
              return o;
            })
          };
        }).filter(Boolean);
      },
      /** The input values a calculator uses when you pass nothing. */
      defaults: function (id) { return prepare(spec(id), {}); },
      /** Run a calculator. Missing inputs take their defaults. Throws CalculatorError on bad input. */
      calculate: function (id, inputs) {
        var s = spec(id), v = prepare(s, inputs);
        validate(s, v);
        try { return shape(id, v, s.compute(v)); }
        catch (err) { if (err instanceof CalculatorError) throw err; throw new CalculatorError(err.message); }
      },
      /** Evaluate an expression such as "2^10 + sqrt(16)". Angles are in degrees unless options.angle is "rad". */
      evaluate: function (expression, opts) {
        try { return e.evalExpr(expression, !(opts && opts.angle === 'rad'), opts && opts.ans); }
        catch (err) { throw new CalculatorError(err.message); }
      },
      /** Convert a number between units. list of units: units(category). */
      convert: function (category, value, from, to) {
        var c = e.CONV[category];
        if (!c) throw new CalculatorError('Unknown category "' + category + '". Use one of: ' + Object.keys(e.CONV).join(', ') + '.');
        if (!c[1][from] || !c[1][to]) throw new CalculatorError('Unknown unit. ' + category + ' units: ' + Object.keys(c[1]).join(', ') + '.');
        return e.convert(category, Number(value), from, to);
      },
      units: function (category) {
        if (!category) return Object.keys(e.CONV);
        var c = e.CONV[category];
        if (!c) throw new CalculatorError('Unknown category "' + category + '".');
        return Object.keys(c[1]).map(function (k) { return { id: k, name: c[1][k][0] }; });
      },
      categories: CATEGORIES.slice(),
      options: { currency: options.currency || 'USD', locale: options.locale || 'en-US', region: options.region || 'US' }
    };
  }

  var api = createCalculator();
  api.createCalculator = createCalculator;
  api.CalculatorError = CalculatorError;
  api.site = SITE;
  return api;

});

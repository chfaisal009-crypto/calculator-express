# calculator-express

72 tested calculators for money, health, math and everyday sums, in one dependency-free JavaScript file. Mortgage, loan, amortization, compound interest, BMI, calories, TDEE, macros, zakat, GPA, percentages, dates, unit conversion and more.

Every calculator here also runs live, with the formula explained, at **[Calculator Express](https://calculator.express)**.

- No dependencies. Works in Node 18+ and in the browser.
- Each calculator validates its inputs and returns display-ready results with a clear error message when an input is wrong.
- Results are formatted for any currency and locale.
- Command-line tool included.
- TypeScript types included.

## Install

```sh
npm install github:chfaisal009-crypto/calculator-express
```

Or load it straight into a page:

```html
<script src="https://cdn.jsdelivr.net/gh/chfaisal009-crypto/calculator-express@v1.0.0/index.js"></script>
<!-- window.CalculatorExpress -->
```

## Use

```js
const { calculate } = require('calculator-express');

const r = calculate('mortgage', { price: 400000, down: 20, years: 30, rate: 6.5 });
r.result;   // { label: 'Monthly payment', value: '$2,547.62' }
r.details;  // [{ label: 'Principal and interest', value: '$2,022.62' }, ...]
r.table;    // year-by-year amortization schedule
```

Any input you leave out takes its default, so `calculate('bmi')` works on its own. See [docs/calculators.md](docs/calculators.md) for every calculator's inputs, defaults and method.

### Currency, locale and units

```js
const { createCalculator } = require('calculator-express');
const uk = createCalculator({ currency: 'GBP', locale: 'en-GB', region: 'GB' });

uk.calculate('salary', { amount: 35000, per: 'year' }).result.value; // '£35,000.00'
uk.calculate('bmi', { cm: 180, kg: 82 }).result.value;               // '25.3 kg/m²' (metric by default outside the US)
```

### Errors

```js
const { calculate, CalculatorError } = require('calculator-express');
try {
  calculate('loan', { amount: -5 });
} catch (err) {
  if (err instanceof CalculatorError) console.log(err.field, err.message);
  // amount "Loan amount" (amount) must be at least 1.
}
```

### Other functions

```js
const cx = require('calculator-express');

cx.list();                                // every calculator with its inputs, defaults and options
cx.defaults('auto-loan');                 // the inputs a calculator uses when you pass nothing
cx.evaluate('sin(30) + 2^2');             // 4.5 (degrees by default)
cx.convert('length', 1, 'mi', 'km');      // 1.609344
cx.units('temp');                         // [{ id: 'c', name: 'Celsius' }, ...]
```

### Command line

```sh
npx github:chfaisal009-crypto/calculator-express list
npx github:chfaisal009-crypto/calculator-express mortgage --help
npx github:chfaisal009-crypto/calculator-express mortgage --price 350000 --down 10 --rate 6.25 --years 25
npx github:chfaisal009-crypto/calculator-express zakat --cash 12000 --goldG 50 --currency GBP
npx github:chfaisal009-crypto/calculator-express eval "2^10 + sqrt(16)"
```

## Calculators

### Financial

| Calculator | id | What it does |
| --- | --- | --- |
| [Mortgage Calculator](https://calculator.express/mortgage-calculator/) | [`mortgage`](docs/calculators.md#mortgage) | Monthly payment with tax, insurance and HOA, plus a year-by-year payoff schedule. |
| [Loan Calculator](https://calculator.express/loan-calculator/) | [`loan`](docs/calculators.md#loan) | Monthly payment, total repaid and total interest for any fixed-rate loan. |
| [Auto Loan Calculator](https://calculator.express/auto-loan-calculator/) | [`auto-loan`](docs/calculators.md#auto-loan) | Car payment after down payment, trade-in and sales tax. |
| [Interest Calculator](https://calculator.express/interest-calculator/) | [`interest`](docs/calculators.md#interest) | Growth of a balance with regular monthly or yearly contributions. |
| [Payment Calculator](https://calculator.express/payment-calculator/) | [`payment`](docs/calculators.md#payment) | Find the monthly payment for a fixed term, or how long a fixed payment takes to clear a debt. |
| [Retirement Calculator](https://calculator.express/retirement-calculator/) | [`retirement`](docs/calculators.md#retirement) | Projected savings at retirement against what you will need, adjusted for inflation. |
| [Amortization Calculator](https://calculator.express/amortization-calculator/) | [`amortization`](docs/calculators.md#amortization) | Yearly breakdown of interest, principal and remaining balance on a loan. |
| [Investment Calculator](https://calculator.express/investment-calculator/) | [`investment`](docs/calculators.md#investment) | Future value of a lump sum plus monthly investing at an expected return. |
| [Compound Interest Calculator](https://calculator.express/compound-interest-calculator/) | [`compound-interest`](docs/calculators.md#compound-interest) | Future value and effective annual rate for any compounding frequency. |
| [Salary Calculator](https://calculator.express/salary-calculator/) | [`salary`](docs/calculators.md#salary) | Convert pay between hourly, daily, weekly, monthly and yearly amounts. |
| [Interest Rate Calculator](https://calculator.express/interest-rate-calculator/) | [`interest-rate`](docs/calculators.md#interest-rate) | Find the real yearly rate on a loan from its amount, term and monthly payment. |
| [Sales Tax Calculator](https://calculator.express/sales-tax-calculator/) | [`sales-tax`](docs/calculators.md#sales-tax) | Add sales tax to a price, or strip it out of a tax-inclusive total. |
| [Tip Calculator](https://calculator.express/tip-calculator/) | [`tip`](docs/calculators.md#tip) | Tip amount, total bill and what each person pays when splitting. |
| [Discount Calculator](https://calculator.express/discount-calculator/) | [`discount`](docs/calculators.md#discount) | Sale price and savings from a percent off, with stacked discounts and tax. |
| [VAT Calculator](https://calculator.express/vat-calculator/) | [`vat`](docs/calculators.md#vat) | Add VAT to a net price or remove it from a gross price at any rate. |
| [Inflation Calculator](https://calculator.express/inflation-calculator/) | [`inflation`](docs/calculators.md#inflation) | What an amount will cost in future, and what today's money will be worth, at a given inflation rate. |
| [Credit Card Payoff Calculator](https://calculator.express/credit-card-payoff-calculator/) | [`credit-card-payoff`](docs/calculators.md#credit-card-payoff) | How long a card balance takes to clear, or the payment needed to clear it by a date. |
| [Savings Goal Calculator](https://calculator.express/savings-goal-calculator/) | [`savings-goal`](docs/calculators.md#savings-goal) | The monthly amount to save to reach a target by a set date, with interest. |
| [ROI Calculator](https://calculator.express/roi-calculator/) | [`roi`](docs/calculators.md#roi) | Return on investment as a percentage, with profit and annualized return. |
| [Margin Calculator](https://calculator.express/margin-calculator/) | [`margin`](docs/calculators.md#margin) | Profit margin and markup from cost and price, or the price to charge for a target margin. |

### Fitness and Health

| Calculator | id | What it does |
| --- | --- | --- |
| [BMI Calculator](https://calculator.express/bmi-calculator/) | [`bmi`](docs/calculators.md#bmi) | Body mass index, weight category and the healthy weight range for your height. |
| [Calorie Calculator](https://calculator.express/calorie-calculator/) | [`calorie`](docs/calculators.md#calorie) | Daily calories to maintain, lose or gain weight based on your body and activity. |
| [Body Fat Calculator](https://calculator.express/body-fat-calculator/) | [`body-fat`](docs/calculators.md#body-fat) | Body fat percentage from tape measurements using the US Navy method. |
| [BMR Calculator](https://calculator.express/bmr-calculator/) | [`bmr`](docs/calculators.md#bmr) | Calories your body burns at rest, with daily needs by activity level. |
| [Ideal Weight Calculator](https://calculator.express/ideal-weight-calculator/) | [`ideal-weight`](docs/calculators.md#ideal-weight) | Ideal weight by four established formulas, with the healthy BMI range. |
| [Pace Calculator](https://calculator.express/pace-calculator/) | [`pace`](docs/calculators.md#pace) | Running pace per kilometer and mile, speed, and projected race finish times. |
| [Pregnancy Calculator](https://calculator.express/pregnancy-calculator/) | [`pregnancy`](docs/calculators.md#pregnancy) | How many weeks pregnant you are, your trimester and key dates from your last period. |
| [Due Date Calculator](https://calculator.express/due-date-calculator/) | [`due-date`](docs/calculators.md#due-date) | Estimated due date from your last period, conception date or IVF transfer. |
| [TDEE Calculator](https://calculator.express/tdee-calculator/) | [`tdee`](docs/calculators.md#tdee) | Total daily energy expenditure from your size, age and activity level. |
| [Macro Calculator](https://calculator.express/macro-calculator/) | [`macro`](docs/calculators.md#macro) | Daily protein, carbohydrate and fat targets in grams for your goal. |
| [Ovulation Calculator](https://calculator.express/ovulation-calculator/) | [`ovulation`](docs/calculators.md#ovulation) | Estimated ovulation day and fertile window from your last period and cycle length. |
| [Water Intake Calculator](https://calculator.express/water-intake-calculator/) | [`water-intake`](docs/calculators.md#water-intake) | How much water to drink each day for your weight, exercise and climate. |
| [Heart Rate Zone Calculator](https://calculator.express/heart-rate-zone-calculator/) | [`heart-rate`](docs/calculators.md#heart-rate) | Maximum heart rate and five training zones using the Karvonen method. |
| [One Rep Max Calculator](https://calculator.express/one-rep-max-calculator/) | [`one-rep-max`](docs/calculators.md#one-rep-max) | Estimate your 1RM from a weight and reps, with a table of training percentages. |
| [Sleep Calculator](https://calculator.express/sleep-calculator/) | [`sleep`](docs/calculators.md#sleep) | Best times to go to bed or wake up, based on 90-minute sleep cycles. |

### Math

| Calculator | id | What it does |
| --- | --- | --- |
| [Scientific Calculator](https://calculator.express/scientific-calculator/) | [`scientific`](docs/calculators.md#scientific) | Trigonometry, logs, powers, roots and factorials, by keypad or keyboard. |
| [Fraction Calculator](https://calculator.express/fraction-calculator/) | [`fraction`](docs/calculators.md#fraction) | Add, subtract, multiply and divide fractions with simplified results. |
| [Percentage Calculator](https://calculator.express/percentage-calculator/) | [`percentage`](docs/calculators.md#percentage) | Percent of a number, one number as a percent of another, and percent change. |
| [Random Number Generator](https://calculator.express/random-number-generator/) | [`random-number`](docs/calculators.md#random-number) | One or many random whole numbers or decimals in any range. |
| [Triangle Calculator](https://calculator.express/triangle-calculator/) | [`triangle`](docs/calculators.md#triangle) | Solve any triangle from three known values: sides, angles, area and more. |
| [Standard Deviation Calculator](https://calculator.express/standard-deviation-calculator/) | [`standard-deviation`](docs/calculators.md#standard-deviation) | Standard deviation, variance, mean and median for a list of numbers. |
| [Average Calculator](https://calculator.express/average-calculator/) | [`average`](docs/calculators.md#average) | Mean, median, mode and range for any list of numbers. |
| [Ratio Calculator](https://calculator.express/ratio-calculator/) | [`ratio`](docs/calculators.md#ratio) | Simplify ratios, solve proportions and share an amount in a given ratio. |
| [Quadratic Formula Calculator](https://calculator.express/quadratic-formula-calculator/) | [`quadratic`](docs/calculators.md#quadratic) | Solve ax² + bx + c = 0 for real or complex roots, with discriminant and vertex. |
| [Circle Calculator](https://calculator.express/circle-calculator/) | [`circle`](docs/calculators.md#circle) | Radius, diameter, circumference and area of a circle from any one of them. |
| [Pythagorean Theorem Calculator](https://calculator.express/pythagorean-theorem-calculator/) | [`pythagorean`](docs/calculators.md#pythagorean) | Find the hypotenuse or a missing leg of a right triangle, with area and angles. |
| [LCM and GCF Calculator](https://calculator.express/lcm-and-gcf-calculator/) | [`lcm-gcf`](docs/calculators.md#lcm-gcf) | Least common multiple and greatest common factor of two or more numbers. |
| [Binary, Hex and Decimal Converter](https://calculator.express/binary-converter/) | [`number-base`](docs/calculators.md#number-base) | Convert numbers between binary, octal, decimal and hexadecimal. |
| [Area Calculator](https://calculator.express/area-calculator/) | [`area`](docs/calculators.md#area) | Area of a rectangle, triangle, circle, trapezoid, ellipse or parallelogram. |

### Everyday

| Calculator | id | What it does |
| --- | --- | --- |
| [Age Calculator](https://calculator.express/age-calculator/) | [`age`](docs/calculators.md#age) | Exact age in years, months and days, plus the countdown to the next birthday. |
| [Date Calculator](https://calculator.express/date-calculator/) | [`date`](docs/calculators.md#date) | Days between two dates, or the date a number of days, weeks or months away. |
| [Time Calculator](https://calculator.express/time-calculator/) | [`time`](docs/calculators.md#time) | Add or subtract days, hours, minutes and seconds. |
| [Hours Calculator](https://calculator.express/hours-calculator/) | [`hours`](docs/calculators.md#hours) | Hours worked between a start and end time, less breaks, with optional pay. |
| [GPA Calculator](https://calculator.express/gpa-calculator/) | [`gpa`](docs/calculators.md#gpa) | Grade point average from your courses, credits and letter grades. |
| [Grade Calculator](https://calculator.express/grade-calculator/) | [`grade`](docs/calculators.md#grade) | Weighted course grade so far, and what you need on the rest to hit a target. |
| [Concrete Calculator](https://calculator.express/concrete-calculator/) | [`concrete`](docs/calculators.md#concrete) | Volume of concrete for slabs, footings and columns, with bag counts. |
| [Subnet Calculator](https://calculator.express/subnet-calculator/) | [`subnet`](docs/calculators.md#subnet) | Network address, mask, broadcast and host range for an IPv4 subnet. |
| [Password Generator](https://calculator.express/password-generator/) | [`password`](docs/calculators.md#password) | Strong random passwords, made in your browser and never sent anywhere. |
| [Conversion Calculator](https://calculator.express/conversion-calculator/) | [`conversion`](docs/calculators.md#conversion) | Convert length, weight, temperature, area, volume, speed, time and data units. |
| [Fuel Cost Calculator](https://calculator.express/fuel-cost-calculator/) | [`fuel-cost`](docs/calculators.md#fuel-cost) | Fuel used and cost of a trip from distance, fuel economy and price. |
| [Electricity Cost Calculator](https://calculator.express/electricity-cost-calculator/) | [`electricity-cost`](docs/calculators.md#electricity-cost) | Running cost of an appliance per day, month and year from its wattage. |
| [Square Footage Calculator](https://calculator.express/square-footage-calculator/) | [`square-footage`](docs/calculators.md#square-footage) | Area of a room or plot in square feet, square meters, square yards and acres. |
| [Paint Calculator](https://calculator.express/paint-calculator/) | [`paint`](docs/calculators.md#paint) | How much paint a room needs, allowing for doors, windows and coats. |
| [Word Counter](https://calculator.express/word-counter/) | [`word-counter`](docs/calculators.md#word-counter) | Count words, characters, sentences and paragraphs, with reading and speaking time. |
| [Roman Numeral Converter](https://calculator.express/roman-numeral-converter/) | [`roman-numeral`](docs/calculators.md#roman-numeral) | Convert numbers to Roman numerals and Roman numerals back to numbers. |

### Islamic

| Calculator | id | What it does |
| --- | --- | --- |
| [Zakat Calculator](https://calculator.express/zakat-calculator/) | [`zakat`](docs/calculators.md#zakat) | Zakat due on cash, gold, silver, investments and business stock, checked against today's nisab. |
| [Zakat al-Fitr Calculator](https://calculator.express/zakat-al-fitr-calculator/) | [`zakat-al-fitr`](docs/calculators.md#zakat-al-fitr) | Fitrana for your whole household, from a set amount per person or the price of a staple food. |
| [Fidya and Kaffarah Calculator](https://calculator.express/fidya-kaffarah-calculator/) | [`fidya-kaffarah`](docs/calculators.md#fidya-kaffarah) | What to pay for missed or broken Ramadan fasts, or for a broken oath. |
| [Waqf Calculator](https://calculator.express/waqf-calculator/) | [`waqf`](docs/calculators.md#waqf) | See how a waqf endowment grows and how much income it pays to good causes over the years. |
| [Islamic Inheritance Calculator](https://calculator.express/islamic-inheritance-calculator/) | [`inheritance`](docs/calculators.md#inheritance) | Shares of an estate under the Quranic rules of mirath for spouses, children, parents and siblings. |
| [Islamic Mortgage Calculator](https://calculator.express/islamic-mortgage-calculator/) | [`islamic-mortgage`](docs/calculators.md#islamic-mortgage) | Monthly payment on a halal home purchase plan, split into rent and buying your share. |
| [Hijri Date Converter](https://calculator.express/hijri-date-converter/) | [`hijri`](docs/calculators.md#hijri) | Convert Gregorian dates to the Islamic Hijri calendar and back, with the next Ramadan and Eid dates. |

## Accuracy

The calculators use published, standard methods, named in [the reference](docs/calculators.md): the fixed-rate loan formula, Mifflin-St Jeor for energy needs, WHO bands for BMI, the US Navy method for body fat, Karvonen heart rate zones, Umm al-Qura for Hijri dates and so on. The test suite checks published worked examples, classic inheritance cases (including awl and radd) and 31 years of Umm al-Qura dates against outside sources.

Results are estimates for general guidance, not financial, medical, legal or religious advice. If you find a result that looks wrong, please [open an issue](../../issues) with the inputs and the figure you expected.

## Licence

MIT. You are free to use these calculators in commercial and non-commercial projects. A link back to [calculator.express](https://calculator.express) is appreciated but not required.

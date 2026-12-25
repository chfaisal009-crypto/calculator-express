# Calculator reference

Every calculator in `calculator-express`, with its inputs, the method it uses and a worked example. Each one also runs live on [Calculator Express](https://calculator.express).

Input names are the keys you pass to `calculate(id, inputs)`. Any input you leave out takes the default shown.

- [Financial](#financial)
- [Fitness and Health](#health)
- [Math](#math)
- [Everyday](#everyday)
- [Islamic](#islamic)

## Financial

### Mortgage Calculator

<a id="mortgage"></a>Monthly payment with tax, insurance and HOA, plus a year-by-year payoff schedule. Try it live: [Mortgage Calculator](https://calculator.express/mortgage-calculator/).

```js
calculate("mortgage", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `price` | Home price | number | 400000 | Unit: currency. Min 1 |
| `down` | Down payment | number | 20 | Unit: %. Min 0. Max 100 |
| `years` | Loan term | number | 30 | Unit: years. Min 1 |
| `rate` | Interest rate | number | 6.5 | Unit: %. Min 0 |
| `tax` | Property tax per year | number | 4800 | Unit: currency. Optional |
| `ins` | Home insurance per year | number | 1500 | Unit: currency. Optional |
| `hoa` | HOA fee per month | number | 0 | Unit: currency. Optional |

#### How the mortgage payment is worked out

The loan amount is the home price minus your down payment. The monthly principal and interest payment uses the standard fixed-rate formula: M = P × r ÷ (1 − (1 + r)^(−n)), where P is the loan amount, r is the yearly rate divided by 12, and n is the number of monthly payments.

Property tax and home insurance are divided by 12 and added to the payment along with any HOA fee, which is how most lenders collect them. The schedule shows how each year's payments split between interest and principal. Early years are mostly interest, so extra payments made early save the most.

**Worked example.** A $400,000 home with 20% down leaves a $320,000 loan. Over 30 years at 6.5%, principal and interest come to $2,022.62 a month. Adding $4,800 a year in property tax and $1,500 in insurance brings the monthly payment to $2,547.62, and total interest over the loan is $408,142.36.


### Loan Calculator

<a id="loan"></a>Monthly payment, total repaid and total interest for any fixed-rate loan. Try it live: [Loan Calculator](https://calculator.express/loan-calculator/).

```js
calculate("loan", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `amount` | Loan amount | number | 25000 | Unit: currency. Min 1 |
| `rate` | Interest rate | number | 7.5 | Unit: %. Min 0 |
| `years` | Term (years) | number | 5 | Unit: years. Optional |
| `months` | Term (extra months) | number | 0 | Unit: months. Optional |

#### About this loan calculator

Enter the amount you want to borrow, the yearly interest rate and the term. The calculator assumes a fixed rate with equal monthly payments, which covers most personal loans, student loans and car finance.

The total interest figure is the real price of borrowing. Compare it across different terms: a longer term lowers the monthly payment but nearly always raises the total you repay.

**Worked example.** A $25,000 loan at 7.5% over 5 years costs $500.95 a month. Over 60 payments you repay $30,056.92, of which $5,056.92 is interest.


### Auto Loan Calculator

<a id="auto-loan"></a>Car payment after down payment, trade-in and sales tax. Try it live: [Auto Loan Calculator](https://calculator.express/auto-loan-calculator/).

```js
calculate("auto-loan", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `price` | Vehicle price | number | 35000 | Unit: currency. Min 1 |
| `down` | Down payment | number | 5000 | Unit: currency. Optional |
| `trade` | Trade-in value | number | 0 | Unit: currency. Optional |
| `tax` | Sales tax | number | 7 | Unit: %. Optional |
| `rate` | Interest rate | number | 6.9 | Unit: %. Min 0 |
| `months` | Loan term | number | 60 | Unit: months. Min 1 |

#### How the car payment is calculated

Sales tax is applied to the vehicle price after the trade-in value is taken off, which is the rule in most US states. The loan amount is the price plus tax, minus your down payment and trade-in.

The payment then follows the standard fixed-rate loan formula. Total cost adds the price, the tax and every dollar of interest, so you can compare a cheaper car on a long loan against a dearer one on a short loan.

**Worked example.** A $35,000 car with $5,000 down and 7% sales tax needs a $32,450 loan. At 6.9% over 60 months the payment is $641.02 a month, with $6,011.14 paid in interest.


### Interest Calculator

<a id="interest"></a>Growth of a balance with regular monthly or yearly contributions. Try it live: [Interest Calculator](https://calculator.express/interest-calculator/).

```js
calculate("interest", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `p` | Starting amount | number | 20000 | Unit: currency. Min 0 |
| `monthly` | Monthly contribution | number | 200 | Unit: currency. Optional |
| `annual` | Annual contribution | number | 0 | Unit: currency. Optional |
| `rate` | Interest rate | number | 5 | Unit: %. Min 0 |
| `years` | Time | number | 10 | Unit: years. Min 1. Max 100 |
| `n` | Compounding | select | "12" | One of: `12` (Monthly), `1` (Annually), `2` (Semi-annually), `4` (Quarterly), `365` (Daily) |

#### How interest builds up

The calculator grows your balance month by month. Each month the balance earns interest at the rate implied by your chosen compounding frequency, then your monthly contribution is added. Yearly contributions are added at the end of each year.

The table separates what you paid in from what the interest added. Over long periods the interest column usually overtakes the contributions, which is compound growth at work.

**Worked example.** Starting with $20,000 and adding $200 a month at 5% compounded monthly gives $63,996.65 after 10 years. You paid in $44,000 and earned $19,996.65 in interest.


### Payment Calculator

<a id="payment"></a>Find the monthly payment for a fixed term, or how long a fixed payment takes to clear a debt. Try it live: [Payment Calculator](https://calculator.express/payment-calculator/).

```js
calculate("payment", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | Solve for | select | "term" | One of: `term` (Monthly payment (fixed term)), `pay` (Time to pay off (fixed payment)) |
| `amount` | Loan amount | number | 20000 | Unit: currency. Min 1 |
| `rate` | Interest rate | number | 6 | Unit: %. Min 0 |
| `years` | Loan term | number | 5 | Unit: years. Min 0.1. Only used for some choices of the other inputs |
| `pay` | Monthly payment | number | 400 | Unit: currency. Min 0.01. Only used for some choices of the other inputs |

#### Two ways to use it

With a fixed term, the calculator returns the payment that clears the loan in exactly that time. With a fixed payment, it returns how many months the debt lasts, which suits credit cards and overdrafts where you choose what to pay.

If the payment is smaller than one month of interest the balance grows instead of shrinking, and the calculator tells you the minimum you need to pay.

**Worked example.** Repaying $20,000 at 6% over 5 years takes $386.66 a month and costs $3,199.36 in interest. Paying a fixed $400 a month instead clears the same debt in 4 years and 10 months.


### Retirement Calculator

<a id="retirement"></a>Projected savings at retirement against what you will need, adjusted for inflation. Try it live: [Retirement Calculator](https://calculator.express/retirement-calculator/).

```js
calculate("retirement", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `age` | Current age | number | 35 | Min 0 |
| `ret` | Retirement age | number | 67 | Min 1 |
| `life` | Life expectancy | number | 90 | Min 1 |
| `saved` | Current savings | number | 50000 | Unit: currency. Optional |
| `monthly` | Monthly contribution | number | 800 | Unit: currency. Optional |
| `pre` | Return before retirement | number | 7 | Unit: %. Min 0 |
| `post` | Return after retirement | number | 4 | Unit: %. Min 0 |
| `infl` | Inflation | number | 2.5 | Unit: %. Min 0 |
| `income` | Yearly income needed (today's money) | number | 50000 | Unit: currency. Min 0 |

#### What the projection assumes

Your current savings and monthly contributions grow at the pre-retirement return until you stop work. The income you want is entered in today's money and raised by inflation each year, so the result reflects real buying power.

The savings needed is the lump sum that would fund that rising income from retirement to your life expectancy, while the remaining balance earns the post-retirement return. Returns and inflation are steady assumptions, so treat the result as a planning guide and revisit it yearly.

**Worked example.** A 35-year-old with $50,000 saved who adds $800 a month at a 7% return would have about $1,609,349 at age 67.


### Amortization Calculator

<a id="amortization"></a>Yearly breakdown of interest, principal and remaining balance on a loan. Try it live: [Amortization Calculator](https://calculator.express/amortization-calculator/).

```js
calculate("amortization", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `amount` | Loan amount | number | 200000 | Unit: currency. Min 1 |
| `rate` | Interest rate | number | 6 | Unit: %. Min 0 |
| `years` | Loan term | number | 15 | Unit: years. Min 1. Max 60 |

#### Reading an amortization schedule

Amortization means paying a loan off through equal instalments. Each payment first covers the interest on the remaining balance, and the rest reduces the balance. As the balance falls, less goes to interest and more to principal.

The schedule totals each year so you can see the balance at any point, which is useful when planning a refinance, an overpayment or a sale.

**Worked example.** A $200,000 loan at 6% over 15 years has a monthly payment of $1,687.71. Total interest over the 180 payments is $103,788.46.


### Investment Calculator

<a id="investment"></a>Future value of a lump sum plus monthly investing at an expected return. Try it live: [Investment Calculator](https://calculator.express/investment-calculator/).

```js
calculate("investment", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `p` | Starting amount | number | 10000 | Unit: currency. Min 0 |
| `monthly` | Monthly contribution | number | 500 | Unit: currency. Optional |
| `rate` | Expected yearly return | number | 7 | Unit: %. Min 0 |
| `years` | Time invested | number | 20 | Unit: years. Min 1. Max 100 |
| `n` | Compounding | select | "12" | One of: `12` (Monthly), `1` (Annually), `2` (Semi-annually), `4` (Quarterly), `365` (Daily) |

#### How the projection works

The starting amount and each monthly contribution grow at your expected yearly return. Contributions are added at the end of each month.

Real investments rise and fall, so the smooth line here is an average. Try a lower return to see a cautious case. Long-run stock market returns are often quoted at 6% to 7% a year after inflation, but nothing is guaranteed.

**Worked example.** Investing $10,000 plus $500 a month at a 7% yearly return grows to $300,850.72 after 20 years. Of that, $130,000 is money you paid in and $170,850.72 is growth.


### Compound Interest Calculator

<a id="compound-interest"></a>Future value and effective annual rate for any compounding frequency. Try it live: [Compound Interest Calculator](https://calculator.express/compound-interest-calculator/).

```js
calculate("compound-interest", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `p` | Principal | number | 10000 | Unit: currency. Min 0 |
| `rate` | Annual interest rate | number | 5 | Unit: %. Min 0 |
| `years` | Time | number | 10 | Unit: years. Min 0 |
| `n` | Compounding | select | "12" | One of: `12` (Monthly), `1` (Annually), `2` (Semi-annually), `4` (Quarterly), `365` (Daily), `c` (Continuously) |

#### The compound interest formula

A = P × (1 + r ÷ n)^(n × t), where P is the principal, r the yearly rate, n the number of compounding periods a year and t the time in years. With continuous compounding the formula becomes A = P × e^(r × t).

The effective annual rate (APY) is what the account really pays over a year once compounding is included. It lets you compare accounts that compound on different schedules.

**Worked example.** $10,000 at 5% compounded monthly grows to $16,470.09 in 10 years, earning $6,470.09 in interest. The effective annual rate (APY) is 5.116%.


### Salary Calculator

<a id="salary"></a>Convert pay between hourly, daily, weekly, monthly and yearly amounts. Try it live: [Salary Calculator](https://calculator.express/salary-calculator/).

```js
calculate("salary", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `amount` | Pay amount | number | 30 | Unit: currency. Min 0 |
| `per` | Per | select | "hour" | One of: `hour` (Hour), `day` (Day), `week` (Week), `month` (Month), `year` (Year) |
| `hpw` | Hours per week | number | 40 | Min 1. Max 168 |
| `dpw` | Days per week | number | 5 | Min 1. Max 7 |
| `hol` | Holidays per year | number | 10 | Optional |
| `vac` | Vacation days per year | number | 15 | Optional |

#### How pay is converted

The calculator turns your figure into an hourly rate using your hours per week, then scales it to every other pay period on a 52-week year.

The adjusted column reduces each figure for holidays and vacation days. It shows what you earn for time actually worked, which matters for contractors and hourly staff who are not paid for days off.

**Worked example.** $30 an hour for 40 hours a week is $62,400 a year, $5,200 a month or $2,400 every two weeks.


### Interest Rate Calculator

<a id="interest-rate"></a>Find the real yearly rate on a loan from its amount, term and monthly payment. Try it live: [Interest Rate Calculator](https://calculator.express/interest-rate-calculator/).

```js
calculate("interest-rate", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `amount` | Loan amount | number | 30000 | Unit: currency. Min 1 |
| `years` | Term (years) | number | 5 | Unit: years. Optional |
| `months` | Term (extra months) | number | 0 | Unit: months. Optional |
| `pay` | Monthly payment | number | 600 | Unit: currency. Min 0.01 |

#### Finding the rate behind a quote

Dealers and lenders often quote a monthly payment without a rate. Enter the amount borrowed, the term and the payment, and the calculator finds the yearly rate that makes the numbers agree.

The loan formula cannot be rearranged to give the rate directly, so the calculator narrows in on it by repeated halving until the answer is exact to several decimal places.

**Worked example.** Borrowing $30,000 and repaying $600 a month for 5 years means you pay $6,000 in interest, which is an interest rate of 7.42% a year.


### Sales Tax Calculator

<a id="sales-tax"></a>Add sales tax to a price, or strip it out of a tax-inclusive total. Try it live: [Sales Tax Calculator](https://calculator.express/sales-tax-calculator/).

```js
calculate("sales-tax", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | Price entered is | select | "before" | One of: `before` (Before tax), `after` (After tax (tax included)) |
| `price` | Price | number | 100 | Unit: currency. Min 0 |
| `rate` | Sales tax rate | number | 8.25 | Unit: %. Min 0 |

#### Adding and removing sales tax

To add tax, multiply the price by the rate: tax = price × rate ÷ 100. To remove tax from a total that already includes it, divide by 1 plus the rate: before-tax price = total ÷ (1 + rate ÷ 100).

The same sums work for VAT and GST. Rates vary by state, county and city, so check the combined rate for where the sale takes place.

**Worked example.** A $100 item at an 8.25% sales tax rate has $8.25 of tax and costs $108.25 in total.


### Tip Calculator

<a id="tip"></a>Tip amount, total bill and what each person pays when splitting. Try it live: [Tip Calculator](https://calculator.express/tip-calculator/).

```js
calculate("tip", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `bill` | Bill amount | number | 60 | Unit: currency. Min 0 |
| `tip` | Tip | number | 15 | Unit: %. Min 0 |
| `people` | Number of people | number | 2 | Min 1 |

#### How to work out a tip

Multiply the bill by the tip percentage and divide by 100. A 15% tip on a 60 bill is 60 × 15 ÷ 100 = 9. Add the tip to the bill for the total, then divide by the number of people to split it evenly.

In the United States 15% to 20% is usual for table service. In the UK and much of Europe 10% to 12.5% is common and a service charge may already be on the bill, so check before adding more.

**Worked example.** A $60 bill with a 15% tip adds $9.00, for a total of $69.00. Split between 2 people, each pays $34.50.


### Discount Calculator

<a id="discount"></a>Sale price and savings from a percent off, with stacked discounts and tax. Try it live: [Discount Calculator](https://calculator.express/discount-calculator/).

```js
calculate("discount", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `price` | Original price | number | 80 | Unit: currency. Min 0 |
| `off` | Discount | number | 25 | Unit: %. Min 0. Max 100 |
| `extra` | Extra discount on the sale price | number | 0 | Unit: %. Max 100. Optional |
| `tax` | Sales tax | number | 0 | Unit: %. Optional |

#### How to calculate a discount

Multiply the original price by the discount percentage to find the saving, then subtract it. A 25% discount on 80 saves 80 × 0.25 = 20, so the sale price is 60.

When a second discount is applied to the sale price, the percentages do not add up. 20% off followed by a further 10% off is 28% off in total, not 30%, because the second discount applies to the already reduced price.

**Worked example.** An $80 item at 25% off costs $60.00, a saving of $20.00.


### VAT Calculator

<a id="vat"></a>Add VAT to a net price or remove it from a gross price at any rate. Try it live: [VAT Calculator](https://calculator.express/vat-calculator/).

```js
calculate("vat", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | Amount entered | select | "add" | One of: `add` (Excludes VAT (add VAT)), `remove` (Includes VAT (remove VAT)) |
| `amount` | Amount | number | 100 | Unit: currency. Min 0 |
| `rate` | VAT rate | number | 20 | Unit: %. Min 0 |

#### Adding and removing VAT

To add VAT, multiply the net price by 1 plus the rate. At 20%, a net price of 100 becomes 100 × 1.20 = 120. To remove VAT from a price that includes it, divide by 1 plus the rate: 120 ÷ 1.20 = 100.

A common mistake is to take 20% off the gross price to find the net. That gives 96, which is wrong, because the VAT is 20% of the net price and not of the gross. The UK standard rate is 20%, with a reduced rate of 5% on some goods. EU standard rates range from 17% to 27%.

**Worked example.** A net price of 100 at 20% VAT has 20.00 of VAT and a gross price of 120.00. Working backwards, a gross price of 120 at 20% contains 20.00 of VAT.


### Inflation Calculator

<a id="inflation"></a>What an amount will cost in future, and what today's money will be worth, at a given inflation rate. Try it live: [Inflation Calculator](https://calculator.express/inflation-calculator/).

```js
calculate("inflation", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `amount` | Amount today | number | 1000 | Unit: currency. Min 0 |
| `rate` | Inflation rate per year | number | 3 | Unit: %. Min -50 |
| `years` | Number of years | number | 10 | Unit: years. Min 0. Max 200 |

#### How inflation changes the value of money

Prices compound like interest. The future cost of something is today's cost × (1 + rate)^(years). At 3% a year, prices rise by about 34% in 10 years, so something costing 1,000 today costs about 1,344.

The same sum of money buys less over time. Its buying power is the amount ÷ (1 + rate)^(years). This calculator applies the rate you choose to every year. Official figures such as CPI vary from year to year, so use a long-run average for planning. Many central banks target 2%.

**Worked example.** At 3% inflation, something that costs $1,000 today will cost $1,343.92 in 10 years. Over the same time, $1,000 kept as cash will buy only what $744.09 buys today.


### Credit Card Payoff Calculator

<a id="credit-card-payoff"></a>How long a card balance takes to clear, or the payment needed to clear it by a date. Try it live: [Credit Card Payoff Calculator](https://calculator.express/credit-card-payoff-calculator/).

```js
calculate("credit-card-payoff", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | Work out | select | "time" | One of: `time` (Time to pay off with a fixed payment), `pay` (Payment needed to pay off by a deadline) |
| `balance` | Card balance | number | 5000 | Unit: currency. Min 0.01 |
| `apr` | Interest rate (APR) | number | 22.9 | Unit: %. Min 0 |
| `pay` | Monthly payment | number | 150 | Unit: currency. Min 0.01. Only used for some choices of the other inputs |
| `months` | Pay off within | number | 24 | Unit: months. Min 1. Only used for some choices of the other inputs |

#### How credit card interest builds up

Card interest is charged each month on the remaining balance at the yearly rate divided by 12. Your payment first covers that interest and only the remainder reduces the balance, so small payments on a high rate take years to clear a debt.

Choose a fixed monthly payment to see how long the balance lasts and what it costs in interest. Or set a deadline and the calculator gives the payment that clears the balance in time. Both assume you stop spending on the card.

**Worked example.** A $5,000 balance at 22.9% APR takes 4 years and 6 months to clear at $150 a month, with $3,021.57 paid in interest. Paying $261.62 a month clears it in 24 months and cuts the interest to $1,278.84.


### Savings Goal Calculator

<a id="savings-goal"></a>The monthly amount to save to reach a target by a set date, with interest. Try it live: [Savings Goal Calculator](https://calculator.express/savings-goal-calculator/).

```js
calculate("savings-goal", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `goal` | Savings goal | number | 20000 | Unit: currency. Min 0.01 |
| `have` | Saved so far | number | 2000 | Unit: currency. Min 0. Optional |
| `rate` | Interest rate per year | number | 4 | Unit: %. Min 0 |
| `years` | Time to reach the goal | number | 5 | Unit: years. Min 0.1. Max 100 |

#### Working out how much to save

The calculator first grows your current savings at the interest rate to see how much of the goal they will cover. The remaining gap is then spread over equal monthly deposits, each of which also earns interest until the target date.

The longer the time and the higher the rate, the more of the goal is paid for by interest. For short goals of a year or two, interest makes little difference and the monthly amount is close to the gap divided by the number of months.

**Worked example.** To reach $20,000 in 5 years with $2,000 already saved and 4% interest, you need to save $264.83 a month. You pay in $17,889.84 in total and interest adds $2,110.16.


### ROI Calculator

<a id="roi"></a>Return on investment as a percentage, with profit and annualized return. Try it live: [ROI Calculator](https://calculator.express/roi-calculator/).

```js
calculate("roi", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `cost` | Amount invested | number | 10000 | Unit: currency. Min 0.01 |
| `value` | Amount returned | number | 13500 | Unit: currency. Min 0 |
| `years` | Time held (optional) | number | 3 | Unit: years. Min 0. Optional |

#### The ROI formula

Return on investment is the gain divided by the cost: ROI = (amount returned − amount invested) ÷ amount invested × 100. Investing 10,000 and getting back 13,500 is a 35% return.

ROI ignores time, so a 35% return over three years looks the same as 35% in one year. The annualized return corrects for this: (amount returned ÷ amount invested)^(1 ÷ years) − 1. It lets you compare investments held for different lengths of time.

**Worked example.** Investing $10,000 and receiving $13,500 is a profit of $3,500 and an ROI of 35%. Held for 3 years, that is an annualized return of 10.52%.


### Margin Calculator

<a id="margin"></a>Profit margin and markup from cost and price, or the price to charge for a target margin. Try it live: [Margin Calculator](https://calculator.express/margin-calculator/).

```js
calculate("margin", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | I know | select | "price" | One of: `price` (Cost and selling price), `margin` (Cost and the margin I want), `markup` (Cost and the markup I want) |
| `cost` | Cost | number | 60 | Unit: currency. Min 0 |
| `price` | Selling price | number | 100 | Unit: currency. Min 0.01. Only used for some choices of the other inputs |
| `margin` | Profit margin | number | 40 | Unit: %. Max 99.99. Only used for some choices of the other inputs |
| `markup` | Markup | number | 50 | Unit: %. Min 0. Only used for some choices of the other inputs |

#### Margin and markup are not the same

Both start from the same profit, which is price minus cost. Margin divides the profit by the selling price. Markup divides it by the cost. An item that costs 60 and sells for 100 makes 40 profit, which is a 40% margin and a 66.67% markup.

To hit a target margin, divide the cost by 1 minus the margin: 60 ÷ (1 − 0.40) = 100. Adding 40% to the cost instead gives 84, which is only a 28.6% margin. Confusing the two is one of the most common pricing mistakes.

**Worked example.** A product that costs $60 and sells for $100 makes $40 profit. That is a profit margin of 40% and a markup of 66.67%.


## Fitness and Health

### BMI Calculator

<a id="bmi"></a>Body mass index, weight category and the healthy weight range for your height. Try it live: [BMI Calculator](https://calculator.express/bmi-calculator/).

```js
calculate("bmi", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `units` | Units | select | "us" | One of: `metric` (Metric (cm, kg)), `us` (US (ft, lb)) |
| `cm` | Height | number | 175 | Unit: cm. Min 1. Only used for some choices of the other inputs |
| `ft` | Height (feet) | number | 5 | Unit: ft. Min 1. Only used for some choices of the other inputs |
| `inch` | Height (inches) | number | 9 | Unit: in. Optional. Only used for some choices of the other inputs |
| `kg` | Weight | number | 70 | Unit: kg. Min 1. Only used for some choices of the other inputs |
| `lb` | Weight | number | 155 | Unit: lb. Min 1. Only used for some choices of the other inputs |

#### How BMI is calculated

BMI is weight in kilograms divided by height in meters squared. The World Health Organization classes 18.5 to 25 as normal weight for adults, 25 to 30 as overweight and 30 or more as obese.

BMI is a quick screening measure. It cannot tell muscle from fat, so athletes can score high while being lean. For children and teenagers, BMI is read against age and sex percentiles instead of these fixed bands.

**Worked example.** A person 175 cm tall weighing 70 kg has a BMI of 22.9, which is in the normal range. The healthy weight range for that height is 56.7 kg to 76.6 kg.


### Calorie Calculator

<a id="calorie"></a>Daily calories to maintain, lose or gain weight based on your body and activity. Try it live: [Calorie Calculator](https://calculator.express/calorie-calculator/).

```js
calculate("calorie", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `age` | Age | number | 30 | Unit: years. Min 15. Max 100 |
| `sex` | Sex | select | "m" | One of: `m` (Male), `f` (Female) |
| `units` | Units | select | "us" | One of: `metric` (Metric (cm, kg)), `us` (US (ft, lb)) |
| `cm` | Height | number | 175 | Unit: cm. Min 1. Only used for some choices of the other inputs |
| `ft` | Height (feet) | number | 5 | Unit: ft. Min 1. Only used for some choices of the other inputs |
| `inch` | Height (inches) | number | 9 | Unit: in. Optional. Only used for some choices of the other inputs |
| `kg` | Weight | number | 70 | Unit: kg. Min 1. Only used for some choices of the other inputs |
| `lb` | Weight | number | 155 | Unit: lb. Min 1. Only used for some choices of the other inputs |
| `act` | Activity level | select | "1.55" | One of: `1.2` (Sedentary: little or no exercise), `1.375` (Light: exercise 1 to 3 days a week), `1.55` (Moderate: exercise 3 to 5 days a week), `1.725` (Active: exercise 6 to 7 days a week), `1.9` (Very active: hard daily exercise or physical job) |

#### Where the numbers come from

The calculator estimates your basal metabolic rate with the Mifflin-St Jeor equation, then multiplies it by an activity factor to get the calories you burn in a day.

A daily shortfall of about 500 kcal leads to roughly 0.5 kg (1 lb) of weight loss a week. These are estimates. Track your weight for two or three weeks and adjust the target if the trend differs.

**Worked example.** A 30-year-old man, 175 cm and 70 kg, who exercises moderately needs about 2,556 kcal a day to maintain weight and about 2,056 kcal a day to lose 0.5 kg a week.


### Body Fat Calculator

<a id="body-fat"></a>Body fat percentage from tape measurements using the US Navy method. Try it live: [Body Fat Calculator](https://calculator.express/body-fat-calculator/).

```js
calculate("body-fat", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `sex` | Sex | select | "m" | One of: `m` (Male), `f` (Female) |
| `units` | Units | select | "us" | One of: `metric` (Metric (cm, kg)), `us` (US (ft, lb)) |
| `kg` | Weight | number | 70 | Unit: kg. Min 1. Only used for some choices of the other inputs |
| `lb` | Weight | number | 155 | Unit: lb. Min 1. Only used for some choices of the other inputs |
| `cm` | Height | number | 175 | Unit: cm. Min 1. Only used for some choices of the other inputs |
| `ft` | Height (feet) | number | 5 | Unit: ft. Min 1. Only used for some choices of the other inputs |
| `inch` | Height (inches) | number | 9 | Unit: in. Optional. Only used for some choices of the other inputs |
| `neck` | Neck | number | 38 | Unit: in. Min 1 |
| `waist` | Waist | number | 85 | Unit: in. Min 1 |
| `hip` | Hip | number | 95 | Unit: in. Min 1. Only used for some choices of the other inputs |

#### The US Navy method

This method estimates body fat from height and the circumference of the neck and waist, plus the hips for women. It was developed by the Naval Health Research Center and is typically within a few percentage points of laboratory methods.

Measure with a flexible tape held level and snug, without compressing the skin. Take each measurement twice and use the average.

**Worked example.** A man 175 cm tall with a 38 cm neck and an 85 cm waist has an estimated body fat of 16.9%, which falls in the fitness category.


### BMR Calculator

<a id="bmr"></a>Calories your body burns at rest, with daily needs by activity level. Try it live: [BMR Calculator](https://calculator.express/bmr-calculator/).

```js
calculate("bmr", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `age` | Age | number | 30 | Unit: years. Min 15. Max 100 |
| `sex` | Sex | select | "m" | One of: `m` (Male), `f` (Female) |
| `units` | Units | select | "us" | One of: `metric` (Metric (cm, kg)), `us` (US (ft, lb)) |
| `cm` | Height | number | 175 | Unit: cm. Min 1. Only used for some choices of the other inputs |
| `ft` | Height (feet) | number | 5 | Unit: ft. Min 1. Only used for some choices of the other inputs |
| `inch` | Height (inches) | number | 9 | Unit: in. Optional. Only used for some choices of the other inputs |
| `kg` | Weight | number | 70 | Unit: kg. Min 1. Only used for some choices of the other inputs |
| `lb` | Weight | number | 155 | Unit: lb. Min 1. Only used for some choices of the other inputs |

#### The Mifflin-St Jeor equation

For men: BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5. For women the final term is −161 instead of +5. Studies have found it to be the most reliable of the common BMR equations for healthy adults.

BMR covers breathing, circulation and cell repair only. The table multiplies it by standard activity factors to estimate your full daily energy use.

**Worked example.** A 30-year-old man who is 175 cm tall and weighs 70 kg has a BMR of about 1,649 kcal a day.


### Ideal Weight Calculator

<a id="ideal-weight"></a>Ideal weight by four established formulas, with the healthy BMI range. Try it live: [Ideal Weight Calculator](https://calculator.express/ideal-weight-calculator/).

```js
calculate("ideal-weight", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `sex` | Sex | select | "m" | One of: `m` (Male), `f` (Female) |
| `units` | Units | select | "us" | One of: `metric` (Metric (cm, kg)), `us` (US (ft, lb)) |
| `cm` | Height | number | 175 | Unit: cm. Min 1. Only used for some choices of the other inputs |
| `ft` | Height (feet) | number | 5 | Unit: ft. Min 1. Only used for some choices of the other inputs |
| `inch` | Height (inches) | number | 9 | Unit: in. Optional. Only used for some choices of the other inputs |

#### About the formulas

The Robinson, Miller, Devine and Hamwi formulas each start from a base weight at 5 feet tall and add a fixed amount per extra inch. They were created to set medication doses, and are widely used as a rough guide to a healthy weight.

None of them accounts for frame size, age or muscle. The healthy BMI range gives a wider and more realistic target than any single number.

**Worked example.** For a man 175 cm tall, the four formulas give 68.7 kg to 72.0 kg, with an average of 70 kg. The healthy BMI range for the same height is 56.7 kg to 76.6 kg.


### Pace Calculator

<a id="pace"></a>Running pace per kilometer and mile, speed, and projected race finish times. Try it live: [Pace Calculator](https://calculator.express/pace-calculator/).

```js
calculate("pace", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `dist` | Distance | number | 10 | Min 0.001 |
| `unit` | Distance unit | select | "1" | One of: `1` (Kilometers), `1.609344` (Miles), `0.001` (Meters) |
| `h` | Hours | number | 0 | Optional |
| `m` | Minutes | number | 50 | Optional |
| `s` | Seconds | number | 0 | Optional |

#### Pace, speed and finish times

Pace is time divided by distance. Enter a recent run and the calculator returns your pace per kilometer and per mile, your speed, and the time a half marathon or marathon would take at the same pace.

Holding one pace over a longer race is harder than the projection suggests. Most runners slow by a few percent each time the distance doubles.

**Worked example.** Running 10 km in 50 minutes is a pace of 5:00 per km, or 8:03 per mile, at a speed of 12 km/h. Held for a full marathon, that pace gives a time of about 3 hours 31 minutes.


### Pregnancy Calculator

<a id="pregnancy"></a>How many weeks pregnant you are, your trimester and key dates from your last period. Try it live: [Pregnancy Calculator](https://calculator.express/pregnancy-calculator/).

```js
calculate("pregnancy", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `lmp` | First day of last period | date | "2026-10-30" |  |
| `cycle` | Average cycle length | number | 28 | Unit: days. Min 20. Max 45 |

#### How pregnancy is dated

Pregnancy is counted from the first day of your last period, about two weeks before conception. A typical pregnancy lasts 280 days (40 weeks) from that date on a 28-day cycle. If your cycle is longer or shorter, the dates shift by the difference.

These are estimates for planning. An early ultrasound gives a more accurate date, and your midwife or doctor will confirm it.

**Worked example.** If your last period started on January 1, 2027 and your cycle is 28 days, your estimated due date is October 8, 2027 and conception was around January 15, 2027.


### Due Date Calculator

<a id="due-date"></a>Estimated due date from your last period, conception date or IVF transfer. Try it live: [Due Date Calculator](https://calculator.express/due-date-calculator/).

```js
calculate("due-date", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `method` | Calculate from | select | "280" | One of: `280` (First day of last period), `266` (Conception date), `263` (IVF day 3 transfer date), `261` (IVF day 5 transfer date) |
| `date` | Date | date | "2026-10-30" |  |
| `cycle` | Average cycle length | number | 28 | Unit: days. Min 20. Max 45. Only used for some choices of the other inputs |

#### Methods for estimating a due date

From the last period, the due date is 280 days later (Naegele's rule), adjusted for cycle length. From a known conception date it is 266 days later. For IVF, it is 263 days after a day 3 embryo transfer or 261 days after a day 5 transfer.

A pregnancy is full term from 37 weeks, and most births happen within two weeks either side of the due date.

**Worked example.** A conception date of January 15, 2027 gives an estimated due date of October 8, 2027, which is 266 days later.


### TDEE Calculator

<a id="tdee"></a>Total daily energy expenditure from your size, age and activity level. Try it live: [TDEE Calculator](https://calculator.express/tdee-calculator/).

```js
calculate("tdee", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `age` | Age | number | 30 | Unit: years. Min 15. Max 100 |
| `sex` | Sex | select | "m" | One of: `m` (Male), `f` (Female) |
| `units` | Units | select | "us" | One of: `metric` (Metric (cm, kg)), `us` (US (ft, lb)) |
| `cm` | Height | number | 175 | Unit: cm. Min 1. Only used for some choices of the other inputs |
| `ft` | Height (feet) | number | 5 | Unit: ft. Min 1. Only used for some choices of the other inputs |
| `inch` | Height (inches) | number | 9 | Unit: in. Optional. Only used for some choices of the other inputs |
| `kg` | Weight | number | 70 | Unit: kg. Min 1. Only used for some choices of the other inputs |
| `lb` | Weight | number | 155 | Unit: lb. Min 1. Only used for some choices of the other inputs |
| `act` | Activity level | select | "1.55" | One of: `1.2` (Sedentary: little or no exercise), `1.375` (Light: exercise 1 to 3 days a week), `1.55` (Moderate: exercise 3 to 5 days a week), `1.725` (Active: exercise 6 to 7 days a week), `1.9` (Very active: hard daily exercise or physical job) |

#### What TDEE measures

Total daily energy expenditure is every calorie you burn in a day: the energy your body uses at rest (BMR), plus movement, exercise and digesting food. It is the number of calories that keeps your weight steady.

The calculator estimates BMR with the Mifflin-St Jeor equation and multiplies it by an activity factor from 1.2 for a desk-based life to 1.9 for hard daily training. Eating below your TDEE leads to weight loss and eating above it leads to weight gain.

**Worked example.** A 30-year-old man who is 175 cm tall, weighs 70 kg and exercises 3 to 5 days a week has a BMR of about 1,649 kcal and a TDEE of about 2,556 kcal a day.


### Macro Calculator

<a id="macro"></a>Daily protein, carbohydrate and fat targets in grams for your goal. Try it live: [Macro Calculator](https://calculator.express/macro-calculator/).

```js
calculate("macro", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `age` | Age | number | 30 | Unit: years. Min 15. Max 100 |
| `sex` | Sex | select | "m" | One of: `m` (Male), `f` (Female) |
| `units` | Units | select | "us" | One of: `metric` (Metric (cm, kg)), `us` (US (ft, lb)) |
| `cm` | Height | number | 175 | Unit: cm. Min 1. Only used for some choices of the other inputs |
| `ft` | Height (feet) | number | 5 | Unit: ft. Min 1. Only used for some choices of the other inputs |
| `inch` | Height (inches) | number | 9 | Unit: in. Optional. Only used for some choices of the other inputs |
| `kg` | Weight | number | 70 | Unit: kg. Min 1. Only used for some choices of the other inputs |
| `lb` | Weight | number | 155 | Unit: lb. Min 1. Only used for some choices of the other inputs |
| `act` | Activity level | select | "1.55" | One of: `1.2` (Sedentary: little or no exercise), `1.375` (Light: exercise 1 to 3 days a week), `1.55` (Moderate: exercise 3 to 5 days a week), `1.725` (Active: exercise 6 to 7 days a week), `1.9` (Very active: hard daily exercise or physical job) |
| `goal` | Goal | select | "1" | One of: `0.8` (Lose weight (20% fewer calories)), `1` (Maintain weight), `1.1` (Gain muscle (10% more calories)) |
| `split` | Diet style | select | "30\|40\|30" | One of: `30\|40\|30` (Balanced (30% protein, 40% carbs, 30% fat)), `40\|30\|30` (High protein (40% protein, 30% carbs, 30% fat)), `30\|20\|50` (Low carb (30% protein, 20% carbs, 50% fat)), `20\|55\|25` (High carb (20% protein, 55% carbs, 25% fat)) |

#### How macros are calculated

The calculator estimates the calories you burn in a day, adjusts them for your goal, then divides them between protein, carbohydrates and fat according to the diet style you choose.

Protein and carbohydrates each provide 4 kcal per gram and fat provides 9 kcal per gram. So on 2,556 kcal with a 30/40/30 split, 30% of calories from protein is 767 kcal, or about 192 g. Protein of 1.6 to 2.2 g per kg of body weight is the range most often recommended for building muscle.

**Worked example.** A 30-year-old man, 175 cm and 70 kg, who exercises moderately and wants to maintain weight needs about 2,556 kcal a day. On a balanced 30/40/30 split that is 192 g of protein, 256 g of carbohydrates and 85 g of fat.


### Ovulation Calculator

<a id="ovulation"></a>Estimated ovulation day and fertile window from your last period and cycle length. Try it live: [Ovulation Calculator](https://calculator.express/ovulation-calculator/).

```js
calculate("ovulation", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `lmp` | First day of last period | date | "2026-12-15" |  |
| `cycle` | Average cycle length | number | 28 | Unit: days. Min 20. Max 45 |

#### How the fertile window is estimated

Ovulation usually happens about 14 days before the next period starts. For a 28-day cycle that is day 14, and for a 32-day cycle it is day 18. The calculator counts forward from the first day of your last period using your average cycle length.

Sperm can survive for up to five days and the egg for about one day, so the fertile window runs from five days before ovulation to the day after. These dates are estimates. Cycles vary, and this method should not be relied on to prevent pregnancy.

**Worked example.** If your last period started on January 1, 2027 and your cycle is 28 days, ovulation is estimated for January 15, the fertile window runs from January 10 to January 16, and the next period is expected on January 29.


### Water Intake Calculator

<a id="water-intake"></a>How much water to drink each day for your weight, exercise and climate. Try it live: [Water Intake Calculator](https://calculator.express/water-intake-calculator/).

```js
calculate("water-intake", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `units` | Units | select | "us" | One of: `metric` (Metric (cm, kg)), `us` (US (ft, lb)) |
| `kg` | Weight | number | 70 | Unit: kg. Min 1. Only used for some choices of the other inputs |
| `lb` | Weight | number | 155 | Unit: lb. Min 1. Only used for some choices of the other inputs |
| `exercise` | Exercise per day | number | 30 | Unit: min. Min 0. Optional |
| `climate` | Climate | select | "0" | One of: `0` (Temperate), `0.5` (Hot or humid) |

#### How daily water needs are estimated

A widely used guide is about 33 ml of water for each kilogram of body weight, which is close to half an ounce per pound. The calculator adds 350 ml for every 30 minutes of exercise and a further half liter in hot or humid weather to replace sweat.

The total includes water from all drinks and from food, which typically supplies about a fifth of daily intake. Pale yellow urine is a simple sign that you are drinking enough. People with kidney or heart conditions should follow their doctor's advice.

**Worked example.** A person weighing 70 kg who exercises for 30 minutes a day in a temperate climate needs about 2.7 liters of water a day, which is about 90 US fluid ounces or 11 glasses of 250 ml.


### Heart Rate Zone Calculator

<a id="heart-rate"></a>Maximum heart rate and five training zones using the Karvonen method. Try it live: [Heart Rate Zone Calculator](https://calculator.express/heart-rate-zone-calculator/).

```js
calculate("heart-rate", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `age` | Age | number | 30 | Unit: years. Min 5. Max 110 |
| `rest` | Resting heart rate | number | 60 | Unit: bpm. Min 25. Max 120 |

#### How the zones are worked out

Maximum heart rate is estimated as 220 minus your age. The Karvonen method then uses your heart rate reserve, which is maximum minus resting heart rate. Each zone is a percentage of the reserve added back to your resting rate, so fitter people with lower resting rates get zones that suit them.

Zone 2 builds endurance and is where most steady training is done. Zones 4 and 5 are for hard intervals. Measure your resting heart rate first thing in the morning. Age formulas can be out by 10 beats or more for an individual, so adjust if the zones feel wrong.

**Worked example.** A 30-year-old with a resting heart rate of 60 bpm has an estimated maximum of 190 bpm and a heart rate reserve of 130 bpm. Zone 2, the fat-burning zone, is 138 to 151 bpm.


### One Rep Max Calculator

<a id="one-rep-max"></a>Estimate your 1RM from a weight and reps, with a table of training percentages. Try it live: [One Rep Max Calculator](https://calculator.express/one-rep-max-calculator/).

```js
calculate("one-rep-max", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `weight` | Weight lifted | number | 100 | Min 0.1 |
| `reps` | Repetitions | number | 5 | Min 1. Max 15 |

#### How one rep max is estimated

Testing a true one-rep max is tiring and carries some risk, so it is usually estimated from a lighter set. The Epley formula is weight × (1 + reps ÷ 30). The Brzycki formula is weight × 36 ÷ (37 − reps). The calculator shows both and uses their average.

The estimate is most reliable from sets of 2 to 10 reps taken close to failure. The table converts your 1RM into working weights, since strength programs usually prescribe loads as a percentage of it.

**Worked example.** Lifting 100 kg for 5 reps gives an estimated one rep max of 114.6 kg: 116.7 kg by the Epley formula and 112.5 kg by the Brzycki formula.


### Sleep Calculator

<a id="sleep"></a>Best times to go to bed or wake up, based on 90-minute sleep cycles. Try it live: [Sleep Calculator](https://calculator.express/sleep-calculator/).

```js
calculate("sleep", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | I want to | select | "wake" | One of: `wake` (Wake up at a set time), `bed` (Go to bed at a set time) |
| `time` | Time | time | "07:00" |  |
| `fall` | Time to fall asleep | number | 15 | Unit: min. Min 0. Optional |

#### Why sleep cycles matter

Sleep moves through light, deep and REM stages in cycles of about 90 minutes. Waking at the end of a cycle, during light sleep, feels much easier than being woken from deep sleep in the middle of one.

The calculator counts back from your wake-up time, or forward from your bedtime, in whole cycles and allows time to fall asleep. Most adults need five or six cycles, which is 7.5 to 9 hours. Cycle length varies between people from about 80 to 110 minutes, so adjust by a few minutes if you still wake groggy.

**Worked example.** To wake at 7:00 AM, allowing 15 minutes to fall asleep, go to bed at 11:15 PM for five cycles (7.5 hours of sleep) or at 9:45 PM for six cycles (9 hours).


## Math

### Scientific Calculator

<a id="scientific"></a>Trigonometry, logs, powers, roots and factorials, by keypad or keyboard. Try it live: [Scientific Calculator](https://calculator.express/scientific-calculator/).

```js
const { evaluate } = require("calculator-express");
evaluate("sin(30) + 2^2");            // 4.5 (degrees by default)
evaluate("sqrt(2)", { angle: "rad" });
```

#### Using the scientific calculator

Type a full expression with the keys or your keyboard and press = or Enter. Standard order of operations applies: brackets, powers, multiplication and division, then addition and subtraction. Switch between degrees and radians with the Deg key.

You can type functions directly, such as sin(30), sqrt(2) or ln(10). Ans recalls the last result, and EXP enters scientific notation, so 1.5E3 means 1,500.

**Worked example.** Typing sin(30) + 2^2 in degree mode gives 4.5, because the sine of 30° is 0.5 and 2 squared is 4.


### Fraction Calculator

<a id="fraction"></a>Add, subtract, multiply and divide fractions with simplified results. Try it live: [Fraction Calculator](https://calculator.express/fraction-calculator/).

```js
calculate("fraction", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `n1` | First numerator | number | 1 |  |
| `d1` | First denominator | number | 2 |  |
| `op` | Operation | select | "+" | One of: `+` (Add (+)), `-` (Subtract (-)), `*` (Multiply (×)), `/` (Divide (÷)) |
| `n2` | Second numerator | number | 1 |  |
| `d2` | Second denominator | number | 3 |  |

#### How fractions are combined

To add or subtract, both fractions are put over a common denominator: a/b + c/d = (ad + bc) / bd. To multiply, numerators and denominators are multiplied straight across. To divide, the second fraction is flipped and then multiplied.

The result is reduced by dividing top and bottom by their greatest common divisor, and shown as a mixed number and a decimal as well.

**Worked example.** 1/2 + 1/3 = 5/6, which is about 0.8333 as a decimal.


### Percentage Calculator

<a id="percentage"></a>Percent of a number, one number as a percent of another, and percent change. Try it live: [Percentage Calculator](https://calculator.express/percentage-calculator/).

```js
calculate("percentage", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | Question | select | "of" | One of: `of` (What is X% of Y?), `is` (X is what percent of Y?), `chg` (Percent change from X to Y), `inc` (Y increased or decreased by X%) |
| `x` | X | number | 15 |  |
| `y` | Y | number | 200 |  |

#### The three percentage sums

X% of Y is Y × X ÷ 100. X as a percent of Y is X ÷ Y × 100. The percent change from X to Y is (Y − X) ÷ X × 100, which is positive for an increase and negative for a decrease.

A common slip: a 50% rise followed by a 50% fall does not return to the start. 100 rises to 150, then falls to 75, because the second percentage applies to the new figure.

**Worked example.** 15% of 200 is 30. Going the other way, 30 is 15% of 200, and a rise from 200 to 230 is a 15% increase.


### Random Number Generator

<a id="random-number"></a>One or many random whole numbers or decimals in any range. Try it live: [Random Number Generator](https://calculator.express/random-number-generator/).

```js
calculate("random-number", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `min` | Minimum | number | 1 |  |
| `max` | Maximum | number | 100 |  |
| `count` | How many numbers | number | 1 | Min 1. Max 1000 |
| `type` | Type | select | "int" | One of: `int` (Whole numbers), `dec` (Decimals) |
| `dup` | Allow duplicates | check | true |  |

#### Generating random numbers

Set the lowest and highest values and how many numbers you want. Turn off duplicates to draw unique numbers, as you would for a raffle or lottery pick.

The numbers are produced in your browser and are suitable for games, sampling and decisions. They should not be used for cryptography or anything with security at stake.

**Worked example.** Set the range to 1 to 100 and ask for 5 numbers without duplicates to draw five different numbers, as you would for a raffle.


### Triangle Calculator

<a id="triangle"></a>Solve any triangle from three known values: sides, angles, area and more. Try it live: [Triangle Calculator](https://calculator.express/triangle-calculator/).

```js
calculate("triangle", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | Known values | select | "sss" | One of: `sss` (Three sides (SSS)), `sas` (Two sides and the angle between (SAS)), `asa` (Two angles and the side between (ASA)) |
| `a` | Side a | number | 3 | Min 1e-9. Only used for some choices of the other inputs |
| `b` | Side b | number | 4 | Min 1e-9. Only used for some choices of the other inputs |
| `c` | Side c | number | 5 | Min 1e-9. Only used for some choices of the other inputs |
| `C` | Angle C (between a and b) | number | 90 | Unit: °. Min 1e-9. Only used for some choices of the other inputs |
| `A` | Angle A | number | 36.87 | Unit: °. Min 1e-9. Only used for some choices of the other inputs |
| `B` | Angle B | number | 53.13 | Unit: °. Min 1e-9. Only used for some choices of the other inputs |

#### How the triangle is solved

Missing sides and angles are found with the law of cosines, c² = a² + b² − 2ab cos C, and the law of sines, a ÷ sin A = b ÷ sin B. Angle A is opposite side a, B is opposite b, and C is opposite c.

The area comes from Heron's formula: with s as half the perimeter, area = √(s(s − a)(s − b)(s − c)). The calculator also reports each height, and the radius of the inscribed and circumscribed circles.

**Worked example.** A triangle with sides 3, 4 and 5 is a right triangle with angles of 36.87°, 53.13° and 90°, an area of 6 and a perimeter of 12.


### Standard Deviation Calculator

<a id="standard-deviation"></a>Standard deviation, variance, mean and median for a list of numbers. Try it live: [Standard Deviation Calculator](https://calculator.express/standard-deviation-calculator/).

```js
calculate("standard-deviation", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `data` | Numbers (separate with commas, spaces or new lines) | textarea | "10, 12, 23, 23, 16, 23, 21, 16" |  |
| `kind` | Data is a | select | "s" | One of: `s` (Sample), `p` (Population) |

#### Sample or population?

Standard deviation measures how spread out numbers are around their mean. It is the square root of the variance, which is the average squared distance from the mean.

Choose population when your list contains every value you care about, and the sum of squares is divided by n. Choose sample when the list is a subset of a larger group, and it is divided by n − 1 to correct for the smaller spread a sample tends to show.

**Worked example.** For the values 10, 12, 23, 23, 16, 23, 21 and 16, the mean is 18, the sample standard deviation is 5.237 and the population standard deviation is 4.899.


### Average Calculator

<a id="average"></a>Mean, median, mode and range for any list of numbers. Try it live: [Average Calculator](https://calculator.express/average-calculator/).

```js
calculate("average", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `data` | Numbers (separate with commas, spaces or new lines) | textarea | "4, 8, 15, 16, 23, 42, 8" |  |

#### Mean, median and mode

The mean is the sum of the values divided by how many there are. The median is the middle value when they are sorted, or the average of the two middle values when the count is even. The mode is the value that appears most often.

The three can differ a lot. For incomes or house prices, a few very large values pull the mean up, so the median gives a better picture of a typical value. The range, the largest value minus the smallest, shows how spread out the numbers are.

**Worked example.** For the numbers 4, 8, 15, 16, 23, 42 and 8, the mean is 16.57, the median is 15, the mode is 8 and the range is 38.


### Ratio Calculator

<a id="ratio"></a>Simplify ratios, solve proportions and share an amount in a given ratio. Try it live: [Ratio Calculator](https://calculator.express/ratio-calculator/).

```js
calculate("ratio", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | Calculation | select | "simplify" | One of: `simplify` (Simplify a ratio A : B), `solve` (Find the missing value in A : B = C : X), `split` (Share an amount in the ratio A : B) |
| `a` | A | number | 12 | Min 1e-9 |
| `b` | B | number | 18 | Min 1e-9 |
| `c` | C | number | 30 | Only used for some choices of the other inputs |
| `total` | Amount to share | number | 500 | Only used for some choices of the other inputs |

#### Working with ratios

To simplify a ratio, divide both sides by their greatest common factor. 12 : 18 simplifies to 2 : 3 because both divide by 6. Ratios with decimals are first scaled up to whole numbers.

To solve a proportion A : B = C : X, cross-multiply: X = B × C ÷ A. To share an amount in the ratio A : B, add the parts, divide the amount by that total to find the value of one part, then multiply by each side. Sharing 500 in the ratio 2 : 3 gives 200 and 300.

**Worked example.** The ratio 12 : 18 simplifies to 2 : 3. In the proportion 12 : 18 = 30 : X, the missing value X is 45.


### Quadratic Formula Calculator

<a id="quadratic"></a>Solve ax² + bx + c = 0 for real or complex roots, with discriminant and vertex. Try it live: [Quadratic Formula Calculator](https://calculator.express/quadratic-formula-calculator/).

```js
calculate("quadratic", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `a` | a (coefficient of x²) | number | 1 |  |
| `b` | b (coefficient of x) | number | -3 |  |
| `c` | c (constant) | number | 2 |  |

#### The quadratic formula

The solutions of ax² + bx + c = 0 are x = (−b ± √(b² − 4ac)) ÷ 2a. The expression under the square root, b² − 4ac, is the discriminant.

A positive discriminant gives two different real roots, zero gives one repeated root, and a negative discriminant gives two complex roots. The vertex of the parabola is at x = −b ÷ 2a, which is also its axis of symmetry. The parabola opens upward when a is positive and downward when a is negative.

**Worked example.** For x² − 3x + 2 = 0, the discriminant is 1 and the roots are x = 1 and x = 2. The vertex is at (1.5, −0.25).


### Circle Calculator

<a id="circle"></a>Radius, diameter, circumference and area of a circle from any one of them. Try it live: [Circle Calculator](https://calculator.express/circle-calculator/).

```js
calculate("circle", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `known` | I know the | select | "r" | One of: `r` (Radius), `d` (Diameter), `c` (Circumference), `a` (Area) |
| `x` | Value | number | 5 | Min 1e-12 |

#### Circle formulas

Every measurement of a circle follows from its radius r. The diameter is 2r, the circumference is 2πr and the area is πr². π is approximately 3.14159.

Working backwards, the radius is the diameter ÷ 2, the circumference ÷ 2π, or the square root of the area ÷ π. Enter whichever value you know and the calculator finds the rest.

**Worked example.** A circle with a radius of 5 has a diameter of 10, a circumference of 31.42 and an area of 78.54, which is 25π.


### Pythagorean Theorem Calculator

<a id="pythagorean"></a>Find the hypotenuse or a missing leg of a right triangle, with area and angles. Try it live: [Pythagorean Theorem Calculator](https://calculator.express/pythagorean-theorem-calculator/).

```js
calculate("pythagorean", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | Find | select | "c" | One of: `c` (The hypotenuse (c)), `a` (A missing leg (a)) |
| `a` | Leg a | number | 3 | Min 1e-12. Only used for some choices of the other inputs |
| `b` | Leg b | number | 4 | Min 1e-12 |
| `c` | Hypotenuse c | number | 5 | Min 1e-12. Only used for some choices of the other inputs |

#### The Pythagorean theorem

In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides: a² + b² = c². The hypotenuse c is the longest side, opposite the right angle.

To find the hypotenuse, c = √(a² + b²). To find a missing leg, a = √(c² − b²). Whole-number solutions such as 3, 4, 5 and 5, 12, 13 are called Pythagorean triples and are often used to mark out square corners in building work.

**Worked example.** A right triangle with legs of 3 and 4 has a hypotenuse of 5, because 3² + 4² = 9 + 16 = 25 = 5². Its area is 6 and its perimeter is 12.


### LCM and GCF Calculator

<a id="lcm-gcf"></a>Least common multiple and greatest common factor of two or more numbers. Try it live: [LCM and GCF Calculator](https://calculator.express/lcm-and-gcf-calculator/).

```js
calculate("lcm-gcf", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `data` | Whole numbers (separate with commas or spaces) | textarea | "12, 18, 24" |  |

#### GCF and LCM

The greatest common factor (GCF, also called GCD or HCF) is the largest number that divides every number in the list exactly. The least common multiple (LCM) is the smallest number that every number in the list divides into.

Both can be read from prime factors. 12 = 2 × 2 × 3 and 18 = 2 × 3 × 3. The GCF takes the primes they share, 2 × 3 = 6. The LCM takes the highest power of each prime, 2 × 2 × 3 × 3 = 36. For two numbers, GCF × LCM equals the product of the numbers.

**Worked example.** For 12, 18 and 24, the greatest common factor is 6 and the least common multiple is 72.


### Binary, Hex and Decimal Converter

<a id="number-base"></a>Convert numbers between binary, octal, decimal and hexadecimal. Try it live: [Binary, Hex and Decimal Converter](https://calculator.express/binary-converter/).

```js
calculate("number-base", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `value` | Number | text | "255" |  |
| `from` | Entered in | select | "10" | One of: `2` (Binary (base 2)), `8` (Octal (base 8)), `10` (Decimal (base 10)), `16` (Hexadecimal (base 16)) |

#### How number bases work

Decimal uses ten digits and each place is worth ten times the one to its right. Binary uses two digits, 0 and 1, and each place is worth twice the one to its right. So binary 1111 1111 is 128 + 64 + 32 + 16 + 8 + 4 + 2 + 1 = 255.

Hexadecimal uses sixteen digits, 0 to 9 and then A to F for ten to fifteen. One hex digit stands for exactly four binary digits, which is why programmers use it as a compact way to write binary. FF in hex is 1111 1111 in binary and 255 in decimal.

**Worked example.** The decimal number 255 is 1111 1111 in binary, 377 in octal and FF in hexadecimal. It needs 8 bits.


### Area Calculator

<a id="area"></a>Area of a rectangle, triangle, circle, trapezoid, ellipse or parallelogram. Try it live: [Area Calculator](https://calculator.express/area-calculator/).

```js
calculate("area", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `shape` | Shape | select | "rect" | One of: `rect` (Rectangle or square), `tri` (Triangle), `circle` (Circle), `trap` (Trapezoid), `ellipse` (Ellipse), `para` (Parallelogram) |
| `len` | Length | number | 8 | Min 1e-12. Only used for some choices of the other inputs |
| `wid` | Width | number | 5 | Min 1e-12. Only used for some choices of the other inputs |
| `base` | Base | number | 8 | Min 1e-12. Only used for some choices of the other inputs |
| `top` | Top side | number | 5 | Min 1e-12. Only used for some choices of the other inputs |
| `bottom` | Bottom side | number | 9 | Min 1e-12. Only used for some choices of the other inputs |
| `h` | Height | number | 5 | Min 1e-12. Only used for some choices of the other inputs |
| `r` | Radius | number | 5 | Min 1e-12. Only used for some choices of the other inputs |
| `ra` | Semi-major axis | number | 6 | Min 1e-12. Only used for some choices of the other inputs |
| `rb` | Semi-minor axis | number | 4 | Min 1e-12. Only used for some choices of the other inputs |

#### Area formulas for common shapes

Rectangle: length × width. Triangle: ½ × base × height. Parallelogram: base × height. Trapezoid: ½ × (top + bottom) × height. Circle: π × radius². Ellipse: π × semi-major axis × semi-minor axis.

Height always means the perpendicular height, measured at a right angle to the base, not the length of a slanted side. Use the same unit for every measurement. The area is then in that unit squared, such as square meters or square feet.

**Worked example.** A rectangle 8 long and 5 wide has an area of 40 square units and a perimeter of 26.


## Everyday

### Age Calculator

<a id="age"></a>Exact age in years, months and days, plus the countdown to the next birthday. Try it live: [Age Calculator](https://calculator.express/age-calculator/).

```js
calculate("age", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `dob` | Date of birth | date | "1990-01-01" |  |
| `on` | Age on this date | date | "2026-12-25" |  |

#### How age is counted

The calculator counts full years first, then full months, then the days left over. This matches how age is counted in most countries, where you turn a year older on your birthday.

You can change the second date to find someone's age on any day, past or future, such as a school cut-off date or a retirement date.

**Worked example.** Someone born on January 1, 1990 is exactly 37 years old on January 1, 2027, which is 13,514 days.


### Date Calculator

<a id="date"></a>Days between two dates, or the date a number of days, weeks or months away. Try it live: [Date Calculator](https://calculator.express/date-calculator/).

```js
calculate("date", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | Calculation | select | "diff" | One of: `diff` (Days between two dates), `add` (Add to or subtract from a date) |
| `start` | Start date | date | "2026-12-25" |  |
| `end` | End date | date | "2027-03-25" | Only used for some choices of the other inputs |
| `op` | Operation | select | "1" | One of: `1` (Add), `-1` (Subtract). Only used for some choices of the other inputs |
| `y` | Years | number | 0 | Optional. Only used for some choices of the other inputs |
| `mo` | Months | number | 0 | Optional. Only used for some choices of the other inputs |
| `w` | Weeks | number | 0 | Optional. Only used for some choices of the other inputs |
| `d` | Days | number | 30 | Optional. Only used for some choices of the other inputs |

#### Counting days between dates

The difference counts from the start date up to, but not including, the end date. Weekdays are Monday to Friday. Public holidays are not removed because they differ by country.

When adding months, a date that does not exist in the target month moves to the last day of that month. One month after January 31 is the last day of February.

**Worked example.** From January 1, 2027 to April 1, 2027 is 90 days, or 12 weeks and 6 days, of which 64 are weekdays.


### Time Calculator

<a id="time"></a>Add or subtract days, hours, minutes and seconds. Try it live: [Time Calculator](https://calculator.express/time-calculator/).

```js
calculate("time", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `d1` | Days | number | 0 | Optional |
| `h1` | Hours | number | 2 | Optional |
| `m1` | Minutes | number | 45 | Optional |
| `s1` | Seconds | number | 0 | Optional |
| `op` | Operation | select | "1" | One of: `1` (Add (+)), `-1` (Subtract (-)) |
| `d2` | Days | number | 0 | Optional |
| `h2` | Hours | number | 1 | Optional |
| `m2` | Minutes | number | 30 | Optional |
| `s2` | Seconds | number | 0 | Optional |

#### Adding and subtracting time

Enter two durations and choose whether to add or subtract. The calculator converts both to seconds, does the sum, then converts back so that 60 seconds roll into a minute, 60 minutes into an hour and 24 hours into a day.

It also gives the total as decimal days, hours, minutes and seconds, which is handy for timesheets and spreadsheets.

**Worked example.** 2 hours 45 minutes plus 1 hour 30 minutes is 4 hours 15 minutes, or 4.25 hours.


### Hours Calculator

<a id="hours"></a>Hours worked between a start and end time, less breaks, with optional pay. Try it live: [Hours Calculator](https://calculator.express/hours-calculator/).

```js
calculate("hours", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `start` | Start time | time | "09:00" |  |
| `end` | End time | time | "17:30" |  |
| `brk` | Unpaid break | number | 30 | Unit: min. Optional |
| `rate` | Hourly rate (optional) | number | null | Unit: currency. Optional |

#### Working out hours worked

Enter when you started and finished and any unpaid break. If the end time is earlier than the start, the shift is treated as running past midnight.

Decimal hours are what payroll systems use: 7 hours 30 minutes is 7.5 hours. Add an hourly rate to see the pay for the shift.

**Worked example.** A shift from 9:00 AM to 5:30 PM with a 30-minute unpaid break is 8 hours worked, or 8.00 decimal hours.


### GPA Calculator

<a id="gpa"></a>Grade point average from your courses, credits and letter grades. Try it live: [GPA Calculator](https://calculator.express/gpa-calculator/).

```js
calculate("gpa", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `rows` | Courses | rows | see source | Array of objects with keys `name`, `credits`, `grade` |

#### How GPA is calculated

Each letter grade has a point value on the 4.0 scale. Multiply each course's points by its credits, add the results, then divide by total credits. A 4-credit course therefore counts twice as much as a 2-credit course.

Schools differ on details such as whether an A+ earns 4.0 or 4.3 and how honors courses are weighted, so check your own school's scale for an official figure.

**Worked example.** An A in a 3-credit course, a B+ in a 3-credit course, an A- in a 4-credit course and a B in a 4-credit course give a GPA of 3.48.


### Grade Calculator

<a id="grade"></a>Weighted course grade so far, and what you need on the rest to hit a target. Try it live: [Grade Calculator](https://calculator.express/grade-calculator/).

```js
calculate("grade", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `rows` | Assignments | rows | see source | Array of objects with keys `name`, `grade`, `weight` |
| `target` | Grade you want overall (optional) | number | 85 | Unit: %. Optional |

#### Weighted grades

Each assignment's grade is multiplied by its weight, the results are added, and the sum is divided by the total weight graded so far. That gives your current standing in the course.

Enter the overall grade you want and the calculator works out the average you need across the remaining weight. If it is above 100%, the target is out of reach without extra credit.

**Worked example.** With 90% on homework worth 20%, 78% on a midterm worth 30% and 85% on a project worth 20%, your current grade is 83.43%. To finish with 85% overall you need 88.67% on the remaining 30%.


### Concrete Calculator

<a id="concrete"></a>Volume of concrete for slabs, footings and columns, with bag counts. Try it live: [Concrete Calculator](https://calculator.express/concrete-calculator/).

```js
calculate("concrete", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `shape` | Shape | select | "slab" | One of: `slab` (Slab, footing or wall), `col` (Round column or hole) |
| `units` | Units | select | "us" | One of: `us` (US (ft, in)), `metric` (Metric (m, cm)) |
| `len` | Length | number | 10 | Unit: ft. Min 0.001. Only used for some choices of the other inputs |
| `wid` | Width | number | 10 | Unit: ft. Min 0.001. Only used for some choices of the other inputs |
| `thick` | Thickness | number | 4 | Unit: in. Min 0.001. Only used for some choices of the other inputs |
| `dia` | Diameter | number | 12 | Unit: in. Min 0.001. Only used for some choices of the other inputs |
| `ht` | Height or depth | number | 4 | Unit: ft. Min 0.001. Only used for some choices of the other inputs |
| `qty` | Quantity | number | 1 | Min 1 |

#### Estimating concrete

For a slab, footing or wall the volume is length × width × thickness. For a round column or post hole it is π × radius² × height. Ready-mix is sold by the cubic yard in the US and the cubic meter elsewhere.

Bag counts use typical yields of 0.6 cubic feet for an 80 lb bag and 0.45 cubic feet for a 60 lb bag. Add 5% to 10% for waste.

**Worked example.** A 10 ft by 10 ft slab that is 4 inches thick needs 1.23 cubic yards of concrete (33.33 cubic feet), which is 56 bags of 80 lb mix.


### Subnet Calculator

<a id="subnet"></a>Network address, mask, broadcast and host range for an IPv4 subnet. Try it live: [Subnet Calculator](https://calculator.express/subnet-calculator/).

```js
calculate("subnet", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `ip` | IPv4 address | text | "192.168.1.10" |  |
| `prefix` | Prefix length (CIDR) | number | 24 | Min 0. Max 32 |

#### Reading the results

The prefix length is the number of leading bits that identify the network. A /24 keeps the first 24 bits fixed, leaving 8 bits, or 256 addresses, for hosts. The first address names the network and the last is the broadcast address, so 254 are usable.

Addresses in 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 are private and are not routed on the public internet.

**Worked example.** The address 192.168.1.10/24 is in network 192.168.1.0 with subnet mask 255.255.255.0. The broadcast address is 192.168.1.255 and there are 254 usable hosts, from 192.168.1.1 to 192.168.1.254.


### Password Generator

<a id="password"></a>Strong random passwords, made in your browser and never sent anywhere. Try it live: [Password Generator](https://calculator.express/password-generator/).

```js
calculate("password", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `len` | Length | number | 16 | Min 4. Max 128 |
| `lower` | Lowercase letters (a-z) | check | true |  |
| `upper` | Uppercase letters (A-Z) | check | true |  |
| `digits` | Numbers (0-9) | check | true |  |
| `symbols` | Symbols (!@#$...) | check | true |  |
| `clear` | Leave out look-alikes (l, 1, I, O, 0) | check | false |  |

#### What makes a password strong

Strength comes from length and from the size of the character pool. Entropy, measured in bits, combines both: each extra bit doubles the number of guesses an attacker needs. Aim for 80 bits or more for important accounts.

Passwords are created with your browser's cryptographic random source. Use a different password for every account and keep them in a password manager.

**Worked example.** A 16-character password using lowercase, uppercase, numbers and symbols draws from 86 possible characters and has about 103 bits of entropy, which is rated very strong.


### Conversion Calculator

<a id="conversion"></a>Convert length, weight, temperature, area, volume, speed, time and data units. Try it live: [Conversion Calculator](https://calculator.express/conversion-calculator/).

```js
calculate("conversion", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `cat` | Measurement | select | "length" | One of: `length` (Length), `weight` (Weight), `temp` (Temperature), `area` (Area), `volume` (Volume), `speed` (Speed), `time` (Time), `data` (Data) |
| `x` | Value | number | 1 |  |
| `from` | From | select | "m" | One of: `mm` (Millimeters), `cm` (Centimeters), `m` (Meters), `km` (Kilometers), `in` (Inches), `ft` (Feet), `yd` (Yards), `mi` (Miles), `nmi` (Nautical miles) |
| `to` | To | select | "ft" | One of: `mm` (Millimeters), `cm` (Centimeters), `m` (Meters), `km` (Kilometers), `in` (Inches), `ft` (Feet), `yd` (Yards), `mi` (Miles), `nmi` (Nautical miles) |

#### How units are converted

Each unit is defined by an exact factor to a base unit, such as meters for length or kilograms for weight. A value is converted to the base unit and then to the unit you want. Temperature uses formulas instead, because its scales start from different zero points.

The table lists your value in every unit of the same kind at once. US and UK gallons differ, so both are included.

**Worked example.** 1 mile is 1.609344 kilometers, 1 kilogram is about 2.2046 pounds, and 100 degrees Celsius is 212 degrees Fahrenheit.


### Fuel Cost Calculator

<a id="fuel-cost"></a>Fuel used and cost of a trip from distance, fuel economy and price. Try it live: [Fuel Cost Calculator](https://calculator.express/fuel-cost-calculator/).

```js
calculate("fuel-cost", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `sys` | Units | select | "us" | One of: `us` (US (miles, US gallons)), `uk` (UK (miles, mpg, price per liter)), `metric` (Metric (km, liters)) |
| `dist` | Trip distance | number | 300 | Unit: miles. Min 0 |
| `eff` | Fuel economy | number | 30 | Unit: mpg. Min 0.01 |
| `price` | Fuel price | number | 3.5 | Unit: currency. Min 0 |
| `people` | People sharing the cost | number | 1 | Min 1 |

#### How trip fuel cost is calculated

With miles per gallon, divide the distance by the mpg to get gallons used, then multiply by the price per gallon. With liters per 100 km, multiply the distance by the consumption and divide by 100 to get liters, then multiply by the price per liter.

UK fuel economy is quoted in miles per imperial gallon, which is 4.546 liters, while fuel is sold by the liter. The UK option handles that conversion. Real consumption is usually higher than the official figure, especially in town driving, in cold weather and with a loaded car.

**Worked example.** A 300-mile trip in a car that does 30 mpg uses 10 US gallons. At $3.50 a gallon the fuel costs $35.00, or about $0.12 a mile.


### Electricity Cost Calculator

<a id="electricity-cost"></a>Running cost of an appliance per day, month and year from its wattage. Try it live: [Electricity Cost Calculator](https://calculator.express/electricity-cost-calculator/).

```js
calculate("electricity-cost", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `watts` | Power of the appliance | number | 1000 | Unit: watts. Min 0 |
| `hours` | Hours used per day | number | 3 | Unit: hours. Min 0. Max 24 |
| `price` | Electricity price per kWh | number | 0.16 | Unit: currency. Min 0 |

#### How to work out running costs

Electricity is billed in kilowatt-hours (kWh). One kWh is 1,000 watts used for one hour. Multiply the appliance's power in watts by the hours it runs, divide by 1,000 to get kWh, then multiply by your price per kWh.

The wattage is on the appliance's rating label. Appliances that cycle on and off, such as fridges and heaters with thermostats, use less than their rated power on average, so their real cost is lower than this estimate. Your price per kWh is on your electricity bill.

**Worked example.** A 1,000-watt appliance used for 3 hours a day uses 3 kWh a day. At $0.16 per kWh that costs $0.48 a day, $14.60 a month and $175.20 a year.


### Square Footage Calculator

<a id="square-footage"></a>Area of a room or plot in square feet, square meters, square yards and acres. Try it live: [Square Footage Calculator](https://calculator.express/square-footage-calculator/).

```js
calculate("square-footage", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `units` | Units | select | "us" | One of: `us` (Feet), `metric` (Meters) |
| `len` | Length | number | 12 | Unit: ft. Min 0 |
| `wid` | Width | number | 10 | Unit: ft. Min 0 |
| `qty` | Number of areas this size | number | 1 | Min 1 |
| `price` | Price per square foot or meter (optional) | number | null | Unit: currency. Min 0. Optional |

#### Measuring square footage

Multiply the length by the width, both in feet, to get square feet. A room 12 ft by 10 ft is 120 sq ft. For an L-shaped room, split it into rectangles, work out each one and add them together.

One square meter is 10.764 square feet, one square yard is 9 square feet and one acre is 43,560 square feet. When buying flooring, tiles or turf, add about 10% for cuts and waste. Enter a price per square foot or meter to estimate the cost.

**Worked example.** A room 12 ft long and 10 ft wide is 120 square feet, which is 11.15 square meters or 13.33 square yards. With 10% extra for waste, buy 132 square feet of flooring.


### Paint Calculator

<a id="paint"></a>How much paint a room needs, allowing for doors, windows and coats. Try it live: [Paint Calculator](https://calculator.express/paint-calculator/).

```js
calculate("paint", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `units` | Units | select | "us" | One of: `us` (US (feet, gallons)), `metric` (Metric (meters, liters)) |
| `len` | Room length | number | 14 | Unit: ft. Min 0.01 |
| `wid` | Room width | number | 12 | Unit: ft. Min 0.01 |
| `ht` | Wall height | number | 8 | Unit: ft. Min 0.01 |
| `doors` | Doors | number | 1 | Min 0. Optional |
| `windows` | Windows | number | 2 | Min 0. Optional |
| `coats` | Coats | number | 2 | Min 1 |

#### Estimating paint for a room

Add the lengths of the four walls and multiply by the wall height to get the total wall area. Subtract about 21 sq ft (1.9 m²) for each door and 15 sq ft (1.4 m²) for each average window. Multiply by the number of coats and divide by the paint's coverage.

Typical coverage is about 350 sq ft per US gallon, or 10 m² per liter, for each coat. Fresh plaster, dark colors and textured walls need more. Two coats are standard. The ceiling is not included, so add it separately if you are painting it.

**Worked example.** A room 14 ft by 12 ft with 8 ft walls, one door and two windows has 365 sq ft of wall to paint. Two coats need about 2.1 gallons, so buy 3 one-gallon cans.


### Word Counter

<a id="word-counter"></a>Count words, characters, sentences and paragraphs, with reading and speaking time. Try it live: [Word Counter](https://calculator.express/word-counter/).

```js
calculate("word-counter", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `text` | Type or paste your text | textarea | "The quick brown fox jumps over the lazy dog. It was a bright cold day in April, and the clocks were striking thirteen." |  |

#### What the word counter measures

Paste or type your text and the counts update as you go. A word is any run of characters separated by spaces. Characters are counted with and without spaces, since some limits, such as SMS and meta descriptions, count every character.

Reading time assumes 238 words a minute, the average for adults reading silently in English. Speaking time assumes 130 words a minute, a comfortable pace for a presentation. Your text is processed in your browser and is not uploaded.

**Worked example.** A 1,000-word article takes about 4 minutes to read at 238 words a minute and about 8 minutes to read aloud at 130 words a minute.


### Roman Numeral Converter

<a id="roman-numeral"></a>Convert numbers to Roman numerals and Roman numerals back to numbers. Try it live: [Roman Numeral Converter](https://calculator.express/roman-numeral-converter/).

```js
calculate("roman-numeral", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `value` | Number or Roman numeral | text | "2026" |  |

#### How Roman numerals work

Seven letters stand for values: I is 1, V is 5, X is 10, L is 50, C is 100, D is 500 and M is 1,000. Letters are written from largest to smallest and added together, so MMXXVI is 1,000 + 1,000 + 10 + 10 + 5 + 1 = 2026.

A smaller letter placed before a larger one is subtracted. IV is 4, IX is 9, XL is 40, XC is 90, CD is 400 and CM is 900. No letter is repeated more than three times in a row, and the standard system covers 1 to 3,999. There is no Roman numeral for zero.

**Worked example.** The year 2026 is MMXXVI in Roman numerals. Going the other way, MCMXCIV is 1994.


## Islamic

### Zakat Calculator

<a id="zakat"></a>Zakat due on cash, gold, silver, investments and business stock, checked against today's nisab. Try it live: [Zakat Calculator](https://calculator.express/zakat-calculator/).

```js
calculate("zakat", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `basis` | Nisab standard | select | "silver" | One of: `silver` (Silver: 612.36 g (lower threshold)), `gold` (Gold: 87.48 g) |
| `goldPrice` | Gold price per gram (24 carat) | number | 120 | Unit: currency. Min 0.0001 |
| `silverPrice` | Silver price per gram | number | 1.46 | Unit: currency. Min 0.0001 |
| `cash` | Cash at home and in bank accounts | number | 10000 | Unit: currency. Min 0. Optional |
| `goldG` | Gold you own | number | 0 | Unit: g. Min 0. Optional |
| `karat` | Purity of your gold | select | "22" | One of: `24` (24 carat), `22` (22 carat), `21` (21 carat), `18` (18 carat), `14` (14 carat) |
| `silverG` | Silver you own | number | 0 | Unit: g. Min 0. Optional |
| `invest` | Shares, funds and other investments | number | 0 | Unit: currency. Min 0. Optional |
| `business` | Business stock and goods for sale | number | 0 | Unit: currency. Min 0. Optional |
| `owed` | Money owed to you that you expect back | number | 0 | Unit: currency. Min 0. Optional |
| `other` | Other zakatable wealth | number | 0 | Unit: currency. Min 0. Optional |
| `debts` | Debts and bills due now | number | 0 | Unit: currency. Min 0. Optional |

#### How zakat is calculated

Zakat is 2.5% of the wealth you have held for one lunar year, once that wealth is at or above the nisab. The calculator adds up your cash, gold, silver, investments, business stock and money you expect to be repaid, then takes off debts and bills that are due now.

Gold is valued by its pure content, so 22 carat gold counts as 22/24 of its weight at the 24 carat price. The nisab is the value of 87.48 g of gold or 612.36 g of silver. Many scholars recommend the silver nisab because it is lower, so more people pay and more reaches those in need. Enter today's prices per gram in your currency, as the nisab moves with the metal markets.

#### What counts as zakatable wealth

Cash in hand and in bank accounts, gold and silver, shares and funds, stock held for sale and money owed to you all count. Your home, car, furniture and personal clothing do not. For shares, some scholars ask for zakat on their full market value and others only on the company's zakatable assets, so follow the guidance you trust.

**Worked example.** With $12,000 in cash and savings, 50 g of 22 carat gold at $120 a gram for 24 carat ($5,500), $8,000 in shares and $2,000 of debts due now, net zakatable wealth is $23,500. That is well above the silver nisab of $894.05 (612.36 g at $1.46 a gram), so zakat due is $587.50.


### Zakat al-Fitr Calculator

<a id="zakat-al-fitr"></a>Fitrana for your whole household, from a set amount per person or the price of a staple food. Try it live: [Zakat al-Fitr Calculator](https://calculator.express/zakat-al-fitr-calculator/).

```js
calculate("zakat-al-fitr", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `people` | People you are paying for | number | 4 | Min 1 |
| `mode` | Work out the amount from | select | "amount" | One of: `amount` (A set amount per person), `food` (The price of a staple food) |
| `per` | Amount per person | number | 10 | Unit: currency. Min 0.01. Only used for some choices of the other inputs |
| `kg` | Price of 1 kg of staple food (rice, wheat, dates) | number | 2 | Unit: currency. Min 0.01. Only used for some choices of the other inputs |
| `sa` | Weight of one sa' | number | 2.5 | Unit: kg. Min 1. Max 4. Only used for some choices of the other inputs |

#### How zakat al-Fitr is worked out

Zakat al-Fitr, also called fitrana or sadaqat al-fitr, is one sa' of staple food for each person in the household, paid at the end of Ramadan. A sa' is a measure of volume, roughly 2.5 kg to 3 kg of grain or dates depending on the food and the school of thought.

Many mosques and charities announce a cash amount per person each year. Choose that option and enter their figure, or choose the staple food option and enter the local price of 1 kg of rice, wheat or dates. The total is the amount per person multiplied by everyone you pay for, including children and dependants.

#### When to pay

It should reach those in need before the Eid al-Fitr prayer so they can celebrate Eid too. Paying a day or two early is widely accepted, and many charities collect it throughout Ramadan.

**Worked example.** A family of five paying $12 per person, the amount set by their local mosque, owes $60 in zakat al-Fitr. Using the food method at $2 per kilogram of rice and 2.5 kg per person, each person's share is $5 and the household pays $25.


### Fidya and Kaffarah Calculator

<a id="fidya-kaffarah"></a>What to pay for missed or broken Ramadan fasts, or for a broken oath. Try it live: [Fidya and Kaffarah Calculator](https://calculator.express/fidya-kaffarah-calculator/).

```js
calculate("fidya-kaffarah", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `type` | What you need to pay | select | "fidya" | One of: `fidya` (Fidya: fasts you cannot make up), `kaffarah` (Kaffarah: a fast broken on purpose), `oath` (Kaffarah for a broken oath) |
| `days` | Number of fasts | number | 30 | Min 1. Only used for some choices of the other inputs |
| `oaths` | Number of broken oaths | number | 1 | Min 1. Only used for some choices of the other inputs |
| `meal` | Cost of feeding one person for a day | number | 7 | Unit: currency. Min 0.01 |

#### Fidya: fasts you cannot make up

Fidya is paid by people who cannot fast in Ramadan and are not expected to be able to make the fasts up later, such as the elderly or those with a long-term illness. For each missed fast, one poor person is fed for a day. The calculator multiplies the number of fasts by the cost of feeding one person.

#### Kaffarah: a fast broken on purpose

Breaking a Ramadan fast deliberately without a valid reason requires kaffarah. The first form is fasting 60 days in a row. Only someone who cannot do that feeds 60 poor people instead, which is what the calculator prices. The missed fast must also be made up.

#### Kaffarah for a broken oath

Breaking a sworn oath is expiated by feeding or clothing 10 poor people. If that is not possible, the person fasts for 3 days. Ask your local mosque or charity what one meal costs where you live, as amounts differ by country.

**Worked example.** Someone who cannot fast 10 days of Ramadan for health reasons, and will not be able to make them up, pays fidya by feeding one person per day. At $8 a meal, the fidya is $80. Kaffarah for one fast broken on purpose, paid by feeding 60 people at $8, would be $480.


### Waqf Calculator

<a id="waqf"></a>See how a waqf endowment grows and how much income it pays to good causes over the years. Try it live: [Waqf Calculator](https://calculator.express/waqf-calculator/).

```js
calculate("waqf", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `gift` | One-off gift | number | 1000 | Unit: currency. Min 0. Optional |
| `regular` | Regular gift | number | 0 | Unit: currency. Min 0. Optional |
| `freq` | Regular gift paid | select | "12" | One of: `12` (Monthly), `52` (Weekly), `365` (Daily), `1` (Yearly) |
| `years` | Project over | number | 25 | Unit: years. Min 1. Max 100 |
| `ret` | Yearly investment return | number | 7 | Unit: %. Min 0. Max 50 |
| `reinv` | Share of income reinvested | number | 10 | Unit: %. Min 0. Max 100 |
| `feeInc` | Admin fee on income | number | 10 | Unit: %. Min 0. Max 100 |
| `feeGift` | Admin fee on gifts | number | 10 | Unit: %. Min 0. Max 100 |
| `giftAid` | Add UK Gift Aid (+25%) | check | false |  |

#### How a waqf grows

A waqf is an Islamic endowment. The gift itself is kept and invested for ever, and only the income it earns is spent on charitable causes, so it keeps giving as sadaqah jariyah. The calculator adds your one-off and regular gifts, takes off any admin fee on gifts and, if you choose, adds 25% UK Gift Aid.

Each year the endowment earns your chosen return. Part of that income is reinvested to protect the endowment from inflation, part pays admin costs and the rest is paid out to good causes. The table shows the endowment and the money paid out year by year.

#### Choosing the assumptions

Waqf funds publish their own investment targets and fees, so enter the figures from the fund you are considering. Returns from Sharia-compliant investments rise and fall, so try a lower return to see a cautious case.

**Worked example.** A $5,000 one-off gift plus $50 a month for 20 years, with a 7% yearly return, 10% of income reinvested, a 10% fee on income and a 10% fee on gifts, builds an endowment of $16,803.84. Over the 20 years it earns $15,038.35 of income, of which $12,030.68 is paid out to good causes.


### Islamic Inheritance Calculator

<a id="inheritance"></a>Shares of an estate under the Quranic rules of mirath for spouses, children, parents and siblings. Try it live: [Islamic Inheritance Calculator](https://calculator.express/islamic-inheritance-calculator/).

```js
calculate("inheritance", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `estate` | Total estate | number | 300000 | Unit: currency. Min 0 |
| `debts` | Debts and funeral costs | number | 0 | Unit: currency. Min 0. Optional |
| `will` | Bequest in the will (wasiyyah) | number | 0 | Unit: currency. Min 0. Optional |
| `spouse` | Surviving spouse | select | "wife" | One of: `none` (None), `husband` (Husband), `wife` (Wife or wives) |
| `wives` | Number of wives | number | 1 | Min 1. Max 4. Only used for some choices of the other inputs |
| `sons` | Sons | number | 2 | Min 0. Optional |
| `daughters` | Daughters | number | 1 | Min 0. Optional |
| `brothers` | Full brothers | number | 0 | Min 0. Optional |
| `sisters` | Full sisters | number | 0 | Min 0. Optional |
| `father` | Father is alive | check | false |  |
| `mother` | Mother is alive | check | true |  |

#### How the estate is divided

Before anything is shared, funeral costs and debts are paid. A bequest (wasiyyah) can then be paid to people who are not fixed heirs, up to one third of what is left. The rest is divided under the rules of mirath, also called faraid.

Some heirs have fixed shares set out in the Quran (Surah an-Nisa 4:11, 4:12 and 4:176). A husband receives 1/2, or 1/4 if there are children. A wife receives 1/4, or 1/8 if there are children, shared between wives. A mother receives 1/6 or 1/3, and daughters without a son receive 1/2 or 2/3. Residuary heirs, such as sons, share whatever is left, with a son receiving twice a daughter's share.

#### 'Awl and radd

When the fixed shares add up to more than the whole estate, each is reduced in proportion. This is called 'awl. When fixed shares leave something over and there is no residuary heir, the remainder returns to the heirs other than the spouse in proportion. This is called radd. The table shows the rule applied to each heir.

#### What this calculator covers

It covers spouses, sons, daughters, father, mother, full brothers and full sisters, which are the most common cases. Grandparents, grandchildren and half-siblings follow further rules and are not included. Schools of law differ in some details, so ask a qualified scholar or Islamic wills specialist before distributing a real estate.

**Worked example.** A man leaves $500,000, with $20,000 of debts and funeral costs and a $30,000 bequest, leaving $450,000. His wife receives 1/8 ($56,250) and his mother 1/6 ($75,000). His two sons and one daughter share the remaining $318,750 at two to one, so each son receives $127,500 and the daughter $63,750.


### Islamic Mortgage Calculator

<a id="islamic-mortgage"></a>Monthly payment on a halal home purchase plan, split into rent and buying your share. Try it live: [Islamic Mortgage Calculator](https://calculator.express/islamic-mortgage-calculator/).

```js
calculate("islamic-mortgage", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `price` | Property price | number | 300000 | Unit: currency. Min 1 |
| `deposit` | Deposit | number | 20 | Unit: %. Min 0. Max 99 |
| `years` | Term | number | 25 | Unit: years. Min 1. Max 40 |
| `rate` | Rental rate | number | 5.2 | Unit: %. Min 0 |

#### How a home purchase plan works

Most Islamic mortgages in the UK and elsewhere use diminishing musharakah. You and the bank buy the home together. You pay rent on the bank's share and, with each payment, buy a little more of it until you own the whole home. No interest is charged.

With equal monthly payments the maths matches a standard repayment schedule: rent each month is the bank's share multiplied by the rental rate divided by 12, and the rest of the payment buys more of the property. As your share grows, the rent falls and more of each payment goes to buying the home.

#### Comparing offers

The rental rate is set by the provider and is often reviewed over the term, sometimes in line with a market reference rate. Some providers use ijara or murabaha structures, or split payments differently, so treat the result as a guide and compare it with the provider's own illustration.

**Worked example.** On a $400,000 home with a 20% deposit, the bank's share is $320,000. Over 25 years at a 5.5% rental rate the monthly payment is $1,965.08. In the first month $1,466.67 is rent and $498.41 buys more of the home. Total rent over the term comes to $269,523.99.


### Hijri Date Converter

<a id="hijri"></a>Convert Gregorian dates to the Islamic Hijri calendar and back, with the next Ramadan and Eid dates. Try it live: [Hijri Date Converter](https://calculator.express/hijri-date-converter/).

```js
calculate("hijri", { /* inputs */ });
```

| Input | Label | Type | Default | Notes |
| --- | --- | --- | --- | --- |
| `mode` | Convert | select | "g2h" | One of: `g2h` (Gregorian to Hijri), `h2g` (Hijri to Gregorian) |
| `gdate` | Gregorian date | date | "2026-12-25" | Only used for some choices of the other inputs |
| `hd` | Hijri day | number | 1 | Min 1. Max 30. Only used for some choices of the other inputs |
| `hm` | Hijri month | select | "9" | One of: `1` (1. Muharram), `2` (2. Safar), `3` (3. Rabi al-Awwal), `4` (4. Rabi al-Thani), `5` (5. Jumada al-Ula), `6` (6. Jumada al-Akhirah), `7` (7. Rajab), `8` (8. Shaban), `9` (9. Ramadan), `10` (10. Shawwal), `11` (11. Dhu al-Qadah), `12` (12. Dhu al-Hijjah). Only used for some choices of the other inputs |
| `hy` | Hijri year | number | 1448 | Unit: AH. Min 1343. Max 1500. Only used for some choices of the other inputs |

#### How the Hijri calendar works

The Hijri calendar is lunar. Each month begins with the new crescent moon and lasts 29 or 30 days, so a Hijri year has about 354 days, 11 fewer than a Gregorian year. That is why Ramadan and the Eids move about 11 days earlier each year. Year 1 AH began in 622 CE, the year of the Prophet's migration to Madinah.

This converter uses the Umm al-Qura calendar, the official calendar of Saudi Arabia, which is calculated in advance from astronomical data. Many countries and mosques start each month with a local moon sighting instead, so the date where you live may be a day or two different, especially for the start of Ramadan and the Eids.

**Worked example.** 1 January 2027 is 23 Rajab 1448 AH. The next Ramadan begins on Monday 8 February 2027, Eid al-Fitr falls on Tuesday 9 March 2027 and Eid al-Adha on Sunday 16 May 2027, according to the Umm al-Qura calendar.


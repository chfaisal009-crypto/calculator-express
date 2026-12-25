export interface CalculatorOptions {
  /** ISO 4217 currency code used for money values, e.g. "USD", "GBP", "EUR". Default "USD". */
  currency?: string;
  /** BCP 47 locale for number and date formatting, e.g. "en-US", "en-GB". Default "en-US". */
  locale?: string;
  /** ISO 3166 country code; picks US or metric default units and regional defaults. Default "US". */
  region?: string;
}

export interface InputOption { value: string; label: string; }

export interface InputInfo {
  id: string;
  label: string;
  type: 'number' | 'select' | 'date' | 'time' | 'text' | 'textarea' | 'check' | 'rows';
  default: unknown;
  options?: InputOption[];
  unit?: string;
  min?: number;
  max?: number;
  optional?: boolean;
  /** Only used for some choices of the other inputs. */
  conditional?: boolean;
  columns?: { id: string; label: string; type: string }[];
}

export interface CalculatorInfo {
  id: string;
  title: string;
  category: string;
  description: string;
  /** Live version of the calculator on calculator.express */
  url: string;
  kind: 'form' | 'expression';
  inputs: InputInfo[];
}

export interface LabelledValue { label: string; value: string; }

export interface CalculationResult {
  id: string;
  /** The headline answer, formatted for display. */
  result: LabelledValue;
  details: LabelledValue[];
  table: { head: string[]; rows: string[][] } | null;
  note: string | null;
  /** The inputs after defaults were filled in. */
  inputs: Record<string, unknown>;
  url: string | null;
}

export declare class CalculatorError extends Error {
  /** The input that caused the error, when there is one. */
  field: string | null;
}

export interface Calculator {
  list(): CalculatorInfo[];
  defaults(id: string): Record<string, unknown>;
  calculate(id: string, inputs?: Record<string, unknown>): CalculationResult;
  evaluate(expression: string, options?: { angle?: 'deg' | 'rad'; ans?: number }): number;
  convert(category: string, value: number, from: string, to: string): number;
  units(): string[];
  units(category: string): { id: string; name: string }[];
  categories: { id: string; name: string }[];
  options: Required<CalculatorOptions>;
}

declare const calculatorExpress: Calculator & {
  createCalculator(options?: CalculatorOptions): Calculator;
  CalculatorError: typeof CalculatorError;
  site: string;
};
export = calculatorExpress;

import { Fraction, HUNDRED, ONE, ZERO } from './fraction.ts';

const maximum = new Fraction(1_000_000n);

function clean(raw: string): string {
  return raw.length <= 64 ? raw.trim().replace(/^−/u, '-') : '';
}

export function parseDecimal(raw: string): Fraction | null {
  const match = /^([+-]?)(\d*)(?:[.,](\d+))?$/.exec(clean(raw));
  if (!match || (!match[2] && !match[3])) return null;

  const decimals = match[3] ?? '';
  const sign = match[1] === '-' ? -1n : 1n;
  return new Fraction(sign * BigInt(match[2] + decimals), 10n ** BigInt(decimals.length));
}

export function parseOdds(raw: string): Fraction | null {
  const input = clean(raw);
  if (/^(evens|evs)$/i.test(input)) return new Fraction(2n);

  let odds: Fraction | null;
  const fraction = /^(\d+)\s*\/\s*(\d+)$/.exec(input);
  if (fraction) {
    const numerator = BigInt(fraction[1]);
    const denominator = BigInt(fraction[2]);
    if (!numerator || !denominator) return null;
    odds = ONE.add(new Fraction(numerator, denominator));
  } else if (/^[+-]\d+$/.test(input)) {
    const american = BigInt(input);
    if (american >= 100n) odds = ONE.add(new Fraction(american, 100n));
    else if (american <= -100n) odds = ONE.add(new Fraction(100n, -american));
    else return null;
  } else {
    if (/^[+-]/.test(input)) return null;
    odds = parseDecimal(input);
  }

  return odds && odds.compare(ONE) > 0 && odds.compare(maximum) <= 0 ? odds : null;
}

export function toAmericanOdds(decimal: Fraction): Fraction {
  const profit = decimal.subtract(ONE);
  return profit.compare(ONE) < 0 ? ZERO.subtract(HUNDRED.divide(profit)) : profit.multiply(HUNDRED);
}

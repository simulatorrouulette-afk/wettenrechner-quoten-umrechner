import { type Fraction, HUNDRED, ONE } from './src/fraction.ts';
import { parseOdds, toAmericanOdds } from './src/odds.ts';

function decimal(value: Fraction, minimum: number, precision: number) {
  const scale = 10n ** BigInt(precision);
  const rounded = value.round(scale);
  const digits = String(rounded % scale).padStart(precision, '0').replace(/0+$/, '').padEnd(minimum, '0');
  const whole = (rounded / scale).toLocaleString('de-DE');
  return digits ? `${whole},${digits}` : whole;
}

const [input, extra] = process.argv.slice(2);
const odds = input && extra === undefined ? parseOdds(input) : null;
if (!odds) {
  console.error('Bitte gib eine Dezimalquote, Bruchquote oder US-Quote ein, z. B. „2,50“, „3/2“ oder „+150“.');
  console.error('Aufruf   node cli.ts "2,50"');
  process.exitCode = 1;
} else {
  const profit = odds.subtract(ONE);
  const american = toAmericanOdds(odds);
  const americanUnits = american.round();
  const americanText = americanUnits > 0n ? `+${americanUnits}` : `−${-americanUnits}`;
  const approxDecimal = odds.numerator * 10_000n % odds.denominator !== 0n ? '≈ ' : '';
  const approxAmerican = american.denominator !== 1n ? '≈ ' : '';
  console.log(`Dezimalquote                  ${approxDecimal}${decimal(odds, 2, 4)}`);
  console.log(`Bruchquote                    ${profit.numerator}/${profit.denominator}`);
  console.log(`US-Quote                      ${approxAmerican}${americanText}`);
  console.log(`Implizite Wahrscheinlichkeit  ${decimal(HUNDRED.divide(odds), 0, 2)} %`);
}

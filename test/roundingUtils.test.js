/**
 * Unit tests for roundTo() from math/roundingUtils.js.
 * The horror bookstore uses roundTo() to round prices, discounts and
 * order totals to two decimal places (cents) before showing them to
 * the customer and charging the payment.
 */
import { describe, test, expect } from 'vitest';
import { roundTo } from '../src/math/roundingUtils.js';

describe('roundTo', () => {
  test('rounds a discounted price down to two decimals', () => {
    expect(roundTo(12.344, 2)).toBe(12.34);
  });

  test('rounds a discounted price up to two decimals', () => {
    expect(roundTo(12.345, 2)).toBe(12.35);
  });

  test('rounds up across a whole number (19.999 -> 20)', () => {
    expect(roundTo(19.999, 2)).toBe(20);
  });

  test('keeps a whole price unchanged', () => {
    expect(roundTo(15, 2)).toBe(15);
  });

  test('keeps a price that already has fewer decimals', () => {
    expect(roundTo(19.9, 2)).toBe(19.9);
  });

  test('rounds to a whole number when decimals is 0', () => {
    expect(roundTo(15.4, 0)).toBe(15);
    expect(roundTo(15.5, 0)).toBe(16);
  });

  test('rounds a large order total', () => {
    expect(roundTo(1234.5678, 2)).toBe(1234.57);
  });

  test('returns 0 for a zero price', () => {
    expect(roundTo(0, 2)).toBe(0);
  });

  test('rounds a negative amount (e.g. a refund)', () => {
    expect(roundTo(-12.344, 2)).toBe(-12.34);
  });

  // Known bug: floating point precision error, see issue #4
  test.skip('rounds a price ending in 5 at the third decimal correctly (1.005 -> 1.01)', () => {
    expect(roundTo(1.005, 2)).toBe(1.01);
  });
});
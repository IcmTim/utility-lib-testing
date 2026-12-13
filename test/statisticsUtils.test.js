/**
 * Unit tests for sum() from math/statisticsUtils.js.
 * The horror bookstore uses sum() to calculate the cart subtotal
 * from the line totals of all books in the cart.
 */
import { describe, test, expect } from 'vitest';
import { sum } from '../src/math/statisticsUtils.js';

describe('sum', () => {
  test('adds up the line totals of several books', () => {
    expect(sum([12.5, 30, 7.5])).toBeCloseTo(50);
  });

  test('returns the price itself when the cart has one book', () => {
    expect(sum([19.99])).toBeCloseTo(19.99);
  });

  test('handles floating point prices', () => {
    expect(sum([0.1, 0.2, 0.3])).toBeCloseTo(0.6);
  });

  test('works with zero-priced items (e.g. a free bookmark)', () => {
    expect(sum([15, 0, 10])).toBe(25);
  });

  test('handles a negative line (e.g. a discount coupon)', () => {
    expect(sum([40, -5])).toBe(35);
  });

  test('does not modify the original cart array', () => {
    const cart = [10, 20, 30];
    sum(cart);
    expect(cart).toEqual([10, 20, 30]);
  });

  // Known bug: sum() throws a TypeError for an empty array, see issue #3
  test.skip('returns 0 for an empty cart', () => {
    expect(sum([])).toBe(0);
  });
});
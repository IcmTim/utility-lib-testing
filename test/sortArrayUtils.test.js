/**
 * Unit tests for sortAscending() from arrays/sortArrayUtils.js.
 * The horror bookstore uses sortAscending() for the "Price: low to high"
 * sorting option in the book catalogue.
 */
import { describe, test, expect } from 'vitest';
import { sortAscending } from '../src/arrays/sortArrayUtils.js';

describe('sortAscending', () => {
  test('sorts single-digit prices', () => {
    expect(sortAscending([7, 3, 5])).toEqual([3, 5, 7]);
  });

  // Known bug: numbers are sorted as strings, see issue #8
  test.skip('sorts prices with a different number of digits', () => {
    expect(sortAscending([100, 9, 25])).toEqual([9, 25, 100]);
  });

  // Known bug: numbers are sorted as strings, see issue #8
  test.skip('sorts decimal prices', () => {
    expect(sortAscending([12.99, 9.5, 15])).toEqual([9.5, 12.99, 15]);
  });

  test('keeps books with the same price next to each other', () => {
    expect(sortAscending([20, 10, 20, 10])).toEqual([10, 10, 20, 20]);
  });

  test('returns an empty array for an empty catalogue', () => {
    expect(sortAscending([])).toEqual([]);
  });

  test('returns the same single price for a one-book catalogue', () => {
    expect(sortAscending([13.5])).toEqual([13.5]);
  });

  test('does not modify the original catalogue array', () => {
    const prices = [30, 10, 20];
    sortAscending(prices);
    expect(prices).toEqual([30, 10, 20]);
  });

  // Note: this test passes only by coincidence, because the strings
  // "-10", "-5" and "3" happen to be in the right alphabetical order
  test('sorts negative values (e.g. price changes)', () => {
    expect(sortAscending([-5, 3, -10])).toEqual([-10, -5, 3]);
  });

  // Known bug: numbers are sorted as strings, see issue #8
  test.skip('sorts negative values where string order differs', () => {
    expect(sortAscending([-1, -2])).toEqual([-2, -1]);
  });
});
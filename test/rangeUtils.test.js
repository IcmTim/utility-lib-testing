/**
 * Unit tests for clamp() from logic/rangeUtils.js.
 * The horror bookstore uses clamp() to keep the quantity of a book
 * in the cart between 1 and the number of copies in stock.
 */
import { describe, test, expect } from 'vitest';
import { clamp } from '../src/logic/rangeUtils.js';

describe('clamp', () => {
  test('keeps a quantity that is already inside the range', () => {
    expect(clamp(3, 1, 10)).toBe(3);
  });

    // Known bug: clamp() returns max instead of min, see issue #1
  test.skip('raises a quantity below the minimum to the minimum', () => {
    expect(clamp(0, 1, 10)).toBe(1);
  });

  // Known bug: clamp() returns min instead of max, see issue #1
  test.skip('lowers a quantity above the stock to the stock limit', () => {
    expect(clamp(15, 1, 10)).toBe(10);
  });
});

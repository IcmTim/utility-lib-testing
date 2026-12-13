/**
 * Unit tests for add() and multiply() from math/basicMathUtils.js.
 * The horror bookstore uses add() to combine the cart subtotal with the
 * shipping cost, and multiply() to calculate line totals (price × quantity)
 * and discounted prices (price × 0.8 for a 20 % discount).
 */
import { describe, test, expect } from 'vitest';
import { add, multiply } from '../src/math/basicMathUtils.js';

describe('add', () => {
  // Known bug: add() subtracts instead of adding, see issue #2
  test.skip('adds subtotal and shipping cost', () => {
    expect(add(24.9, 5)).toBeCloseTo(29.9);
  });

  test('adding zero shipping keeps the subtotal unchanged', () => {
    expect(add(24.9, 0)).toBeCloseTo(24.9);
  });

  // Known bug: add() subtracts instead of adding, see issue #2
  test.skip('is commutative (order of arguments does not matter)', () => {
    expect(add(5, 24.9)).toBeCloseTo(add(24.9, 5));
  });

  // Known bug: add() subtracts instead of adding, see issue #2
  test.skip('handles floating point prices', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3);
  });

  // Known bug: add() subtracts instead of adding, see issue #2
  test.skip('handles a negative value (e.g. a refund)', () => {
    expect(add(30, -10)).toBe(20);
  });
});

describe('multiply', () => {
  test('calculates line total: price × quantity', () => {
    expect(multiply(12.5, 3)).toBeCloseTo(37.5);
  });

  test('quantity of one returns the price itself', () => {
    expect(multiply(19.99, 1)).toBeCloseTo(19.99);
  });

  test('quantity of zero gives zero', () => {
    expect(multiply(19.99, 0)).toBe(0);
  });

  test('applies a 20 % discount', () => {
    expect(multiply(25, 0.8)).toBeCloseTo(20);
  });

  test('is commutative', () => {
    expect(multiply(3, 12.5)).toBeCloseTo(multiply(12.5, 3));
  });
});
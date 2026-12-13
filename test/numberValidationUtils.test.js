/**
 * Unit tests for inRange() from validation/numberValidationUtils.js.
 * The horror bookstore uses inRange() to check that a customer's age
 * is between 18 and 120 before allowing them to buy books marked 18+.
 * The range is inclusive, as stated in the function's documentation.
 */
import { describe, test, expect } from 'vitest';
import { inRange } from '../src/validation/numberValidationUtils.js';

const MIN_AGE = 18;
const MAX_AGE = 120;

describe('inRange', () => {
  test('allows an adult customer', () => {
    expect(inRange(25, MIN_AGE, MAX_AGE)).toBe(true);
  });

  test('allows a customer who is exactly 18 (lower bound is inclusive)', () => {
    expect(inRange(18, MIN_AGE, MAX_AGE)).toBe(true);
  });

  test('rejects a customer who is 17', () => {
    expect(inRange(17, MIN_AGE, MAX_AGE)).toBe(false);
  });

  test('rejects an age just below 18 (17.99)', () => {
    expect(inRange(17.99, MIN_AGE, MAX_AGE)).toBe(false);
  });

  test('allows the maximum age (upper bound is inclusive)', () => {
    expect(inRange(120, MIN_AGE, MAX_AGE)).toBe(true);
  });

  test('rejects an unrealistic age above the maximum', () => {
    expect(inRange(121, MIN_AGE, MAX_AGE)).toBe(false);
  });

  test('rejects zero and negative ages', () => {
    expect(inRange(0, MIN_AGE, MAX_AGE)).toBe(false);
    expect(inRange(-5, MIN_AGE, MAX_AGE)).toBe(false);
  });

  test('rejects NaN (e.g. an empty or broken age field)', () => {
    expect(inRange(NaN, MIN_AGE, MAX_AGE)).toBe(false);
  });

  test('rejects null and undefined', () => {
    expect(inRange(null, MIN_AGE, MAX_AGE)).toBe(false);
    expect(inRange(undefined, MIN_AGE, MAX_AGE)).toBe(false);
  });

  test('rejects a non-numeric string', () => {
    expect(inRange('abc', MIN_AGE, MAX_AGE)).toBe(false);
  });

  test('accepts a numeric string because of JavaScript type coercion', () => {
    // Not a bug according to the documentation, but the app must convert
    // form input to a number before calling inRange()
    expect(inRange('18', MIN_AGE, MAX_AGE)).toBe(true);
  });
});
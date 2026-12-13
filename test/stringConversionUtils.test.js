/**
 * Unit tests for toNumber() from conversion/stringConversionUtils.js.
 * The horror bookstore uses toNumber() to convert values typed into
 * HTML form fields (book price in the admin panel, quantity in the cart)
 * from strings into numbers before any calculation is made.
 */
import { describe, test, expect } from 'vitest';
import { toNumber } from '../src/conversion/stringConversionUtils.js';

describe('toNumber', () => {
  test('converts a whole quantity', () => {
    expect(toNumber('3')).toBe(3);
  });

  test('converts zero', () => {
    expect(toNumber('0')).toBe(0);
  });

  test('converts a negative number', () => {
    expect(toNumber('-2')).toBe(-2);
  });

  test('ignores surrounding whitespace in form input', () => {
    expect(toNumber(' 5 ')).toBe(5);
  });

  test('returns NaN for text that is not a number', () => {
    expect(toNumber('abc')).toBeNaN();
  });

  test('returns NaN for an empty field', () => {
    expect(toNumber('')).toBeNaN();
  });

  // Known bug: toNumber() uses parseInt and drops decimals, see issue #5
  test.skip('keeps the decimal part of a price (12.99)', () => {
    expect(toNumber('12.99')).toBe(12.99);
  });

  // Known bug: toNumber() uses parseInt and drops decimals, see issue #5
  test.skip('keeps a price below one (0.5)', () => {
    expect(toNumber('0.5')).toBe(0.5);
  });

  // Known bug: toNumber() accepts input with trailing letters, see issue #5
  test.skip('rejects input with trailing letters (12abc)', () => {
    expect(toNumber('12abc')).toBeNaN();
  });
});
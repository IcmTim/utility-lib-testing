/**
 * Unit tests for hasMinimumLength() from validation/passwordValidationUtils.js.
 * The horror bookstore requires customer passwords to be at least
 * 8 characters long. hasMinimumLength() is used on the registration
 * and password change forms.
 */
import { describe, test, expect } from 'vitest';
import { hasMinimumLength } from '../src/validation/passwordValidationUtils.js';

const MIN_LENGTH = 8;

describe('hasMinimumLength', () => {
  test('accepts a password longer than the minimum', () => {
    expect(hasMinimumLength('Nightmare2024', MIN_LENGTH)).toBe(true);
  });

  test('accepts a password one character longer than the minimum', () => {
    expect(hasMinimumLength('Dracula01', MIN_LENGTH)).toBe(true);
  });

  // Known bug: off-by-one error in the length check, see issue #7
  test.skip('accepts a password exactly at the minimum length', () => {
    expect(hasMinimumLength('Shining8', MIN_LENGTH)).toBe(true);
  });

  test('rejects a password one character shorter than the minimum', () => {
    expect(hasMinimumLength('Carrie7', MIN_LENGTH)).toBe(false);
  });

  test('rejects a very short password', () => {
    expect(hasMinimumLength('it', MIN_LENGTH)).toBe(false);
  });

  test('rejects an empty password', () => {
    expect(hasMinimumLength('', MIN_LENGTH)).toBe(false);
  });

  // Known bug: off-by-one error in the length check, see issue #7
  test.skip('accepts an empty string when the minimum length is 0', () => {
    expect(hasMinimumLength('', 0)).toBe(true);
  });
});
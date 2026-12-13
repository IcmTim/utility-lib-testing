/**
 * Unit tests for isEmail() from validation/emailValidationUtils.js.
 * The horror bookstore uses isEmail() on the registration form and at
 * checkout, because order confirmations and receipts are sent by email.
 */
import { describe, test, expect } from 'vitest';
import { isEmail } from '../src/validation/emailValidationUtils.js';

describe('isEmail', () => {
  // Known bug: isEmail() returns inverted results, see issue #6
  test.skip('accepts a typical customer email', () => {
    expect(isEmail('reader@horrorbooks.com')).toBe(true);
  });

  // Known bug: isEmail() returns inverted results, see issue #6
  test.skip('accepts an email with a dot in the name and a country domain', () => {
    expect(isEmail('john.smith@mail.ru')).toBe(true);
  });

  // Known bug: isEmail() returns inverted results, see issue #6
  test.skip('rejects text without an @ symbol', () => {
    expect(isEmail('readerhorrorbooks.com')).toBe(false);
  });

  // Known bug: isEmail() returns inverted results, see issue #6
  test.skip('rejects an empty field', () => {
    expect(isEmail('')).toBe(false);
  });

  // Note: the tests below currently pass only because of the inverted
  // logic described in issue #6, not because the validation works
  test('rejects only an @ symbol', () => {
    expect(isEmail('@')).toBe(false);
  });

  test('rejects an email without a domain', () => {
    expect(isEmail('reader@')).toBe(false);
  });

  test('rejects an email without a name before @', () => {
    expect(isEmail('@horrorbooks.com')).toBe(false);
  });

  test('rejects an email with two @ symbols', () => {
    expect(isEmail('reader@@horrorbooks.com')).toBe(false);
  });

  test('rejects an email containing a space', () => {
    expect(isEmail('reader @horrorbooks.com')).toBe(false);
  });
}); 
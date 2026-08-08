import { describe, it, expect } from 'vitest';
import {
  validateRequired,
  validateMaxLength,
  validateEmail,
  validatePhone,
  validateDateRange,
} from './validation';

describe('validateRequired', () => {
  it('returns error for empty string', () => {
    expect(validateRequired('', 'Name')).toBe('Name is required');
  });

  it('returns error for whitespace-only string', () => {
    expect(validateRequired('   ', 'Email')).toBe('Email is required');
    expect(validateRequired('\t\n', 'Field')).toBe('Field is required');
  });

  it('returns null for non-empty string', () => {
    expect(validateRequired('hello', 'Name')).toBeNull();
  });

  it('returns null for string with leading/trailing spaces but content', () => {
    expect(validateRequired('  hello  ', 'Name')).toBeNull();
  });
});

describe('validateMaxLength', () => {
  it('returns null when string is within limit', () => {
    expect(validateMaxLength('hello', 10, 'Name')).toBeNull();
  });

  it('returns null when string is exactly at limit', () => {
    expect(validateMaxLength('hello', 5, 'Name')).toBeNull();
  });

  it('returns error when string exceeds limit', () => {
    expect(validateMaxLength('hello world', 5, 'Name')).toBe(
      'Name must be 5 characters or less'
    );
  });

  it('returns null for empty string', () => {
    expect(validateMaxLength('', 100, 'Name')).toBeNull();
  });
});

describe('validateEmail', () => {
  it('accepts valid email addresses', () => {
    expect(validateEmail('user@example.com')).toBeNull();
    expect(validateEmail('test.user@domain.co.uk')).toBeNull();
    expect(validateEmail('a@b.c')).toBeNull();
  });

  it('rejects email without @ sign', () => {
    expect(validateEmail('userexample.com')).toBe('Please enter a valid email address');
  });

  it('rejects email with multiple @ signs', () => {
    expect(validateEmail('user@@example.com')).toBe('Please enter a valid email address');
  });

  it('rejects email with empty local part', () => {
    expect(validateEmail('@example.com')).toBe('Please enter a valid email address');
  });

  it('rejects email without dot in domain', () => {
    expect(validateEmail('user@localhost')).toBe('Please enter a valid email address');
  });

  it('rejects email with empty domain label', () => {
    expect(validateEmail('user@.com')).toBe('Please enter a valid email address');
    expect(validateEmail('user@example.')).toBe('Please enter a valid email address');
    expect(validateEmail('user@example..com')).toBe('Please enter a valid email address');
  });

  it('rejects empty string', () => {
    expect(validateEmail('')).toBe('Please enter a valid email address');
  });
});

describe('validatePhone', () => {
  it('accepts empty string (optional field)', () => {
    expect(validatePhone('')).toBeNull();
  });

  it('accepts digits only', () => {
    expect(validatePhone('5551234567')).toBeNull();
  });

  it('accepts digits with spaces and hyphens', () => {
    expect(validatePhone('555-123-4567')).toBeNull();
    expect(validatePhone('555 123 4567')).toBeNull();
  });

  it('accepts number with parentheses', () => {
    expect(validatePhone('(555) 123-4567')).toBeNull();
  });

  it('accepts leading plus sign', () => {
    expect(validatePhone('+1 555-123-4567')).toBeNull();
    expect(validatePhone('+44 20 7946 0958')).toBeNull();
  });

  it('rejects letters', () => {
    expect(validatePhone('555-ABC-4567')).toBe(
      'Phone number can only contain digits, spaces, hyphens, parentheses, or leading +'
    );
  });

  it('rejects special characters', () => {
    expect(validatePhone('555.123.4567')).toBe(
      'Phone number can only contain digits, spaces, hyphens, parentheses, or leading +'
    );
  });

  it('rejects plus sign not at start', () => {
    expect(validatePhone('555+123')).toBe(
      'Phone number can only contain digits, spaces, hyphens, parentheses, or leading +'
    );
  });
});

describe('validateDateRange', () => {
  function formatLocalDate(date: Date): string {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  it('accepts a date 1 day from today', () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    expect(validateDateRange(formatLocalDate(tomorrow))).toBeNull();
  });

  it('accepts a date 90 days from today', () => {
    const future = new Date();
    future.setDate(future.getDate() + 90);
    expect(validateDateRange(formatLocalDate(future))).toBeNull();
  });

  it('accepts a date 45 days from today', () => {
    const future = new Date();
    future.setDate(future.getDate() + 45);
    expect(validateDateRange(formatLocalDate(future))).toBeNull();
  });

  it('rejects today', () => {
    const today = new Date();
    expect(validateDateRange(formatLocalDate(today))).toBe(
      'Please select a date between 1 and 90 days from today'
    );
  });

  it('rejects a date in the past', () => {
    const past = new Date();
    past.setDate(past.getDate() - 5);
    expect(validateDateRange(formatLocalDate(past))).toBe(
      'Please select a date between 1 and 90 days from today'
    );
  });

  it('rejects a date 91 days from today', () => {
    const future = new Date();
    future.setDate(future.getDate() + 91);
    expect(validateDateRange(formatLocalDate(future))).toBe(
      'Please select a date between 1 and 90 days from today'
    );
  });

  it('rejects invalid date string', () => {
    expect(validateDateRange('not-a-date')).toBe(
      'Please select a date between 1 and 90 days from today'
    );
    expect(validateDateRange('')).toBe(
      'Please select a date between 1 and 90 days from today'
    );
  });

  it('rejects invalid date like Feb 30', () => {
    expect(validateDateRange('2025-02-30')).toBe(
      'Please select a date between 1 and 90 days from today'
    );
  });
});

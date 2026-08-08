// Feature: darkline-arts, Property 4: Field max-length validation
// Feature: darkline-arts, Property 5: Scheduling date range validation
// Feature: darkline-arts, Property 6: Required field enforcement
// Feature: darkline-arts, Property 7: Valid form submission acceptance
// Feature: darkline-arts, Property 8: Email format validation
// Feature: darkline-arts, Property 9: Phone format validation

import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import {
  validateRequired,
  validateMaxLength,
  validateEmail,
  validatePhone,
  validateDateRange,
} from './validation';

// Helper: format a date offset from today as YYYY-MM-DD
function dateFromOffset(offset: number): string {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

describe('Property 4: Field max-length validation', () => {
  // **Validates: Requirements 5.3, 5.4, 6.1, 6.9**

  it('rejects strings longer than max limit', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 1000 }),
        fc.integer({ min: 1, max: 500 }),
        (str, maxLength) => {
          fc.pre(str.length > maxLength);
          const result = validateMaxLength(str, maxLength, 'Field');
          expect(result).not.toBeNull();
        }
      ),
      { numRuns: 100 }
    );
  });

  it('accepts strings at or under max limit', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 0, maxLength: 1000 }),
        fc.integer({ min: 1, max: 500 }),
        (str, maxLength) => {
          fc.pre(str.length <= maxLength);
          const result = validateMaxLength(str, maxLength, 'Field');
          expect(result).toBeNull();
        }
      ),
      { numRuns: 100 }
    );
  });
});

describe('Property 5: Scheduling date range validation', () => {
  // **Validates: Requirements 5.6, 5.7**

  it('accepts dates between 1 and 90 days from today', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 90 }),
        (offset) => {
          const dateStr = dateFromOffset(offset);
          const result = validateDateRange(dateStr);
          expect(result).toBeNull();
        }
      ),
      { numRuns: 100 }
    );
  });

  it('rejects dates outside the 1-90 day range', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: -30, max: 120 }),
        (offset) => {
          fc.pre(offset < 1 || offset > 90);
          const dateStr = dateFromOffset(offset);
          const result = validateDateRange(dateStr);
          expect(result).not.toBeNull();
        }
      ),
      { numRuns: 100 }
    );
  });
});

describe('Property 6: Required field enforcement', () => {
  // **Validates: Requirements 5.9, 6.7**

  it('rejects empty or whitespace-only values as required fields', () => {
    const whitespaceArb = fc.stringOf(
      fc.constantFrom(' ', '\t', '\n', '\r'),
      { minLength: 0, maxLength: 20 }
    );

    fc.assert(
      fc.property(whitespaceArb, (emptyValue) => {
        const result = validateRequired(emptyValue, 'TestField');
        expect(result).not.toBeNull();
        expect(result).toContain('required');
      }),
      { numRuns: 100 }
    );
  });

  it('accepts non-empty, non-whitespace values', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 200 }),
        (value) => {
          fc.pre(value.trim().length > 0);
          const result = validateRequired(value, 'TestField');
          expect(result).toBeNull();
        }
      ),
      { numRuns: 100 }
    );
  });
});

describe('Property 7: Valid form submission acceptance', () => {
  // **Validates: Requirements 5.8**

  const artistPrefArb = fc.constantFrom('Ivonne', 'Rob', 'No Preference') as fc.Arbitrary<'Ivonne' | 'Rob' | 'No Preference'>;
  const tattooSizeArb = fc.constantFrom(
    'Small (under 2 inches)',
    'Medium (2–5 inches)',
    'Large (5–8 inches)',
    'Extra Large (over 8 inches)'
  );

  // Non-empty string that has non-whitespace characters
  const nonEmptyStringArb = (maxLen: number) =>
    fc.string({ minLength: 1, maxLength: maxLen }).filter((s) => s.trim().length > 0);

  const validDateArb = fc.integer({ min: 1, max: 90 }).map(dateFromOffset);

  it('passes validation for fully valid scheduling form data', () => {
    fc.assert(
      fc.property(
        artistPrefArb,
        nonEmptyStringArb(200),
        nonEmptyStringArb(100),
        tattooSizeArb,
        validDateArb,
        (artist, style, placement, size, date) => {
          // Validate all fields
          expect(validateRequired(artist, 'Artist')).toBeNull();
          expect(validateRequired(style, 'Style')).toBeNull();
          expect(validateMaxLength(style, 200, 'Style')).toBeNull();
          expect(validateRequired(placement, 'Placement')).toBeNull();
          expect(validateMaxLength(placement, 100, 'Placement')).toBeNull();
          expect(validateRequired(size, 'Size')).toBeNull();
          expect(validateDateRange(date)).toBeNull();
        }
      ),
      { numRuns: 100 }
    );
  });
});

describe('Property 8: Email format validation', () => {
  // **Validates: Requirements 6.6**

  // Generator for valid email addresses: localpart@label.label
  const validEmailArb = fc
    .tuple(
      fc.stringOf(fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789'.split('')), {
        minLength: 1,
        maxLength: 20,
      }),
      fc.stringOf(fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789'.split('')), {
        minLength: 1,
        maxLength: 15,
      }),
      fc.stringOf(fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz'.split('')), {
        minLength: 2,
        maxLength: 6,
      })
    )
    .map(([local, domain, tld]) => `${local}@${domain}.${tld}`);

  it('accepts valid email addresses (local@domain.tld)', () => {
    fc.assert(
      fc.property(validEmailArb, (email) => {
        const result = validateEmail(email);
        expect(result).toBeNull();
      }),
      { numRuns: 100 }
    );
  });

  it('rejects strings without @ sign', () => {
    fc.assert(
      fc.property(
        fc.stringOf(fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789.'.split('')), {
          minLength: 1,
          maxLength: 30,
        }),
        (str) => {
          fc.pre(!str.includes('@'));
          const result = validateEmail(str);
          expect(result).not.toBeNull();
        }
      ),
      { numRuns: 100 }
    );
  });

  it('rejects emails with empty local part', () => {
    fc.assert(
      fc.property(
        fc.stringOf(fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz'.split('')), {
          minLength: 1,
          maxLength: 10,
        }),
        fc.stringOf(fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz'.split('')), {
          minLength: 2,
          maxLength: 6,
        }),
        (domain, tld) => {
          const email = `@${domain}.${tld}`;
          const result = validateEmail(email);
          expect(result).not.toBeNull();
        }
      ),
      { numRuns: 100 }
    );
  });

  it('rejects emails without dot in domain', () => {
    fc.assert(
      fc.property(
        fc.stringOf(fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz'.split('')), {
          minLength: 1,
          maxLength: 10,
        }),
        fc.stringOf(fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789'.split('')), {
          minLength: 1,
          maxLength: 15,
        }),
        (local, domain) => {
          fc.pre(!domain.includes('.'));
          const email = `${local}@${domain}`;
          const result = validateEmail(email);
          expect(result).not.toBeNull();
        }
      ),
      { numRuns: 100 }
    );
  });
});

describe('Property 9: Phone format validation', () => {
  // **Validates: Requirements 6.8**

  // Generate valid phone strings: optional leading + followed by digits, spaces, hyphens, parens
  const allowedCharsArb = fc.stringOf(
    fc.constantFrom(...'0123456789 -()'.split('')),
    { minLength: 1, maxLength: 20 }
  );

  const validPhoneArb = fc
    .tuple(fc.boolean(), allowedCharsArb)
    .map(([hasPlus, rest]) => (hasPlus ? `+${rest}` : rest));

  it('accepts strings with only allowed characters (digits/spaces/hyphens/parens/leading +)', () => {
    fc.assert(
      fc.property(validPhoneArb, (phone) => {
        const result = validatePhone(phone);
        expect(result).toBeNull();
      }),
      { numRuns: 100 }
    );
  });

  it('accepts empty string (phone is optional)', () => {
    expect(validatePhone('')).toBeNull();
  });

  it('rejects strings containing disallowed characters', () => {
    // Generate a string that contains at least one letter or special char
    const disallowedCharArb = fc.constantFrom(
      ...'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*=[]{}|;:\'",.<>?/~`'.split('')
    );

    const invalidPhoneArb = fc
      .tuple(
        fc.stringOf(fc.constantFrom(...'0123456789 -()'.split('')), {
          minLength: 0,
          maxLength: 10,
        }),
        disallowedCharArb,
        fc.stringOf(fc.constantFrom(...'0123456789 -()'.split('')), {
          minLength: 0,
          maxLength: 10,
        })
      )
      .map(([before, bad, after]) => `${before}${bad}${after}`);

    fc.assert(
      fc.property(invalidPhoneArb, (phone) => {
        const result = validatePhone(phone);
        expect(result).not.toBeNull();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Shared validation utilities for contact and scheduling forms.
 * All functions are pure and return an error message string or null if valid.
 */

/**
 * Validates that a field is not empty or whitespace-only.
 */
export function validateRequired(value: string, fieldName: string): string | null {
  if (!value || value.trim().length === 0) {
    return `${fieldName} is required`;
  }
  return null;
}

/**
 * Validates that a string does not exceed the configured maximum length.
 */
export function validateMaxLength(value: string, maxLength: number, fieldName: string): string | null {
  if (value.length > maxLength) {
    return `${fieldName} must be ${maxLength} characters or less`;
  }
  return null;
}

/**
 * Validates email format: local-part@domain where domain has at least one dot
 * with non-empty labels.
 */
export function validateEmail(value: string): string | null {
  const parts = value.split('@');

  // Must have exactly one @ sign
  if (parts.length !== 2) {
    return 'Please enter a valid email address';
  }

  const [localPart, domain] = parts;

  // Local part must be non-empty
  if (localPart.length === 0) {
    return 'Please enter a valid email address';
  }

  // Domain must have at least one dot with non-empty labels
  const domainLabels = domain.split('.');
  if (domainLabels.length < 2) {
    return 'Please enter a valid email address';
  }

  // All domain labels must be non-empty
  if (domainLabels.some((label) => label.length === 0)) {
    return 'Please enter a valid email address';
  }

  return null;
}

/**
 * Validates phone number format: only digits, spaces, hyphens, parentheses,
 * and optional leading plus sign. Empty value is valid (phone is optional).
 */
export function validatePhone(value: string): string | null {
  // Empty phone is valid (optional field)
  if (value.length === 0) {
    return null;
  }

  // Check for leading plus - if present, validate the rest without it
  const toCheck = value.startsWith('+') ? value.slice(1) : value;

  // Only digits, spaces, hyphens, and parentheses allowed
  const validPattern = /^[\d\s\-()]+$/;
  if (!validPattern.test(toCheck)) {
    return 'Phone number can only contain digits, spaces, hyphens, parentheses, or leading +';
  }

  return null;
}

/**
 * Validates that a date string (ISO format YYYY-MM-DD) represents a date
 * between 1 and 90 calendar days from today (inclusive).
 * Uses local date comparison (start of day).
 */
export function validateDateRange(dateString: string): string | null {
  const errorMessage = 'Please select a date between 1 and 90 days from today';

  // Parse the date string
  const parsed = Date.parse(dateString);
  if (isNaN(parsed)) {
    return errorMessage;
  }

  // Create date from parsed value and verify it matches the input
  // (catches invalid dates like 2025-02-30)
  const date = new Date(dateString + 'T00:00:00');
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const [inputYear, inputMonth, inputDay] = dateString.split('-').map(Number);
  if (year !== inputYear || month !== inputMonth || day !== inputDay) {
    return errorMessage;
  }

  // Get today at start of day (local time)
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Get the selected date at start of day (local time)
  const selectedDate = new Date(dateString + 'T00:00:00');
  selectedDate.setHours(0, 0, 0, 0);

  // Calculate difference in days
  const diffMs = selectedDate.getTime() - today.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  // Must be at least 1 day and at most 90 days in the future
  if (diffDays < 1 || diffDays > 90) {
    return errorMessage;
  }

  return null;
}

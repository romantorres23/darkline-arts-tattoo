// Feature: darkline-arts, Property 10: Color contrast compliance
// **Validates: Requirements 1.2**

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';

// WCAG relative luminance calculation
function relativeLuminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const sRGB = [r, g, b].map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  );

  return 0.2126 * sRGB[0] + 0.7152 * sRGB[1] + 0.0722 * sRGB[2];
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

// Color palette from tailwind.config.js
const palette = {
  'primary-bg': '#0F0F11',
  'secondary-bg': '#000000',
  charcoal: '#1A1A1D',
  'charcoal-light': '#2C2C2E',
  gold: '#D4AF37',
  crimson: '#DC143C',
};

// Text colors used in the site
const textColors = {
  white: '#FFFFFF',
  'gray-100': '#F3F4F6',
  'gray-300': '#D1D5DB',
  'gray-400': '#9CA3AF',
};

// Body text pairs require 4.5:1 contrast ratio
const bodyTextPairs: { text: string; textHex: string; bg: string; bgHex: string }[] = [
  { text: 'gray-100', textHex: '#F3F4F6', bg: 'primary-bg', bgHex: '#0F0F11' },
  { text: 'gray-100', textHex: '#F3F4F6', bg: 'secondary-bg', bgHex: '#000000' },
  { text: 'gray-100', textHex: '#F3F4F6', bg: 'charcoal', bgHex: '#1A1A1D' },
  { text: 'gray-300', textHex: '#D1D5DB', bg: 'primary-bg', bgHex: '#0F0F11' },
  { text: 'gray-300', textHex: '#D1D5DB', bg: 'secondary-bg', bgHex: '#000000' },
  { text: 'gray-300', textHex: '#D1D5DB', bg: 'charcoal', bgHex: '#1A1A1D' },
  { text: 'white', textHex: '#FFFFFF', bg: 'primary-bg', bgHex: '#0F0F11' },
  { text: 'white', textHex: '#FFFFFF', bg: 'secondary-bg', bgHex: '#000000' },
];

// Large text pairs require 3:1 contrast ratio
const largeTextPairs: { text: string; textHex: string; bg: string; bgHex: string }[] = [
  { text: 'gold', textHex: '#D4AF37', bg: 'primary-bg', bgHex: '#0F0F11' },
  { text: 'gold', textHex: '#D4AF37', bg: 'secondary-bg', bgHex: '#000000' },
  { text: 'gold', textHex: '#D4AF37', bg: 'charcoal', bgHex: '#1A1A1D' },
  { text: 'crimson', textHex: '#DC143C', bg: 'primary-bg', bgHex: '#0F0F11' },
];

describe('Property 10: Color contrast compliance', () => {
  it('body text pairs meet WCAG 2.1 AA 4.5:1 contrast ratio', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...bodyTextPairs),
        (pair) => {
          const ratio = contrastRatio(pair.textHex, pair.bgHex);
          expect(ratio).toBeGreaterThanOrEqual(4.5);
        }
      ),
      { numRuns: bodyTextPairs.length }
    );
  });

  it('large text pairs meet WCAG 2.1 AA 3:1 contrast ratio', () => {
    fc.assert(
      fc.property(
        fc.constantFrom(...largeTextPairs),
        (pair) => {
          const ratio = contrastRatio(pair.textHex, pair.bgHex);
          expect(ratio).toBeGreaterThanOrEqual(3.0);
        }
      ),
      { numRuns: largeTextPairs.length }
    );
  });

  it('reports actual contrast ratios for all pairs', () => {
    const allPairs = [...bodyTextPairs, ...largeTextPairs];
    fc.assert(
      fc.property(
        fc.constantFrom(...allPairs),
        (pair) => {
          const ratio = contrastRatio(pair.textHex, pair.bgHex);
          // All pairs must meet at least large text threshold (3:1)
          expect(ratio).toBeGreaterThanOrEqual(3.0);
        }
      ),
      { numRuns: allPairs.length }
    );
  });
});

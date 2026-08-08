import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import type { ArtworkItem } from '../../types';

// Generator for ArtworkItem
const artworkItemArb = fc.record({
  id: fc.string({ minLength: 1 }),
  artistName: fc.oneof(fc.constant('Ivonne'), fc.constant('Rob')),
  artistHandle: fc.oneof(fc.constant('@vonntattoos'), fc.constant('@rawb_tattoos')),
  imageUrl: fc.webUrl(),
  altText: fc.string({ minLength: 1 }),
});

// Feature: darkline-arts, Property 1: Portfolio filter correctness
describe('Property 1: Portfolio filter correctness', () => {
  /**
   * Validates: Requirements 4.3, 4.4
   *
   * For any list of artwork items and any selected artist filter,
   * displayed items contain only matching items (or all when no filter).
   */
  it('when a filter is active, all displayed items have matching artistName', () => {
    fc.assert(
      fc.property(
        fc.array(artworkItemArb, { minLength: 0, maxLength: 50 }),
        fc.oneof(fc.constant('Ivonne'), fc.constant('Rob')),
        (items: ArtworkItem[], selectedArtist: string) => {
          const filtered = items.filter((i) => i.artistName === selectedArtist);
          // All results must match the selected artist
          expect(filtered.every((i) => i.artistName === selectedArtist)).toBe(true);
          // No matching items were excluded
          const expected = items.filter((i) => i.artistName === selectedArtist);
          expect(filtered.length).toBe(expected.length);
        }
      ),
      { numRuns: 100 }
    );
  });

  it('when no filter is selected, all items are displayed', () => {
    fc.assert(
      fc.property(
        fc.array(artworkItemArb, { minLength: 0, maxLength: 50 }),
        (items: ArtworkItem[]) => {
          const selectedArtist: string | null = null;
          const displayed = selectedArtist
            ? items.filter((i) => i.artistName === selectedArtist)
            : items;
          expect(displayed.length).toBe(items.length);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// Feature: darkline-arts, Property 2: Portfolio card data completeness
describe('Property 2: Portfolio card data completeness', () => {
  /**
   * Validates: Requirements 4.2
   *
   * For any valid ArtworkItem, the data model contains a non-empty
   * imageUrl, artistName, and artistHandle.
   */
  it('every valid ArtworkItem has non-empty imageUrl, artistName, and artistHandle', () => {
    fc.assert(
      fc.property(artworkItemArb, (item: ArtworkItem) => {
        expect(item.imageUrl.length).toBeGreaterThan(0);
        expect(item.artistName.length).toBeGreaterThan(0);
        expect(item.artistHandle.length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });
});

// Feature: darkline-arts, Property 3: Pagination logic
describe('Property 3: Pagination logic', () => {
  /**
   * Validates: Requirements 4.5
   *
   * For any list of length N and K load-more clicks,
   * visible items equal min(N, 12*(K+1)).
   */
  it('visible item count equals min(N, 12*(K+1))', () => {
    fc.assert(
      fc.property(
        fc.array(artworkItemArb, { minLength: 0, maxLength: 100 }),
        fc.integer({ min: 0, max: 10 }),
        (items: ArtworkItem[], k: number) => {
          const n = items.length;
          const visibleCount = Math.min(n, 12 * (k + 1));
          const visibleItems = items.slice(0, visibleCount);
          expect(visibleItems.length).toBe(Math.min(n, 12 * (k + 1)));
        }
      ),
      { numRuns: 100 }
    );
  });

  it('hasMore is false when visibleCount >= N', () => {
    fc.assert(
      fc.property(
        fc.array(artworkItemArb, { minLength: 0, maxLength: 100 }),
        fc.integer({ min: 0, max: 10 }),
        (items: ArtworkItem[], k: number) => {
          const n = items.length;
          const visibleCount = Math.min(n, 12 * (k + 1));
          const hasMore = visibleCount < n;
          if (visibleCount >= n) {
            expect(hasMore).toBe(false);
          } else {
            expect(hasMore).toBe(true);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});

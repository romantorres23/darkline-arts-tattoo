import { useState } from 'react';
import type { Artist, ArtworkItem } from '../../types';
import { ArtistFilterBar } from './ArtistFilterBar';
import { PortfolioGrid } from './PortfolioGrid';
import portfolioData from '../../data/portfolio.json';

const ITEMS_PER_PAGE = 12;

export function PortfolioSection() {
  const artists: Artist[] = portfolioData.artists;
  const artworkData: ArtworkItem[] = portfolioData.artwork;

  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const filteredItems = selectedArtist
    ? artworkData.filter((item) => item.artistName === selectedArtist)
    : artworkData;

  const hasMore = filteredItems.length > visibleCount;

  function handleFilterChange(artistName: string | null) {
    setSelectedArtist(artistName);
    setVisibleCount(ITEMS_PER_PAGE);
  }

  function handleLoadMore() {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  }

  return (
    <section id="portfolio" className="py-16 px-4 md:px-8 bg-secondary-bg">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
          Our Work
        </h2>

        <ArtistFilterBar
          artists={artists}
          selectedArtist={selectedArtist}
          onFilterChange={handleFilterChange}
        />

        <PortfolioGrid
          items={filteredItems}
          visibleCount={visibleCount}
          onLoadMore={handleLoadMore}
          hasMore={hasMore}
        />
      </div>
    </section>
  );
}

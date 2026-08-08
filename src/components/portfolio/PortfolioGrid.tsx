import type { PortfolioGridProps } from '../../types';
import { PortfolioCard } from './PortfolioCard';

export function PortfolioGrid({ items, visibleCount, onLoadMore, hasMore }: PortfolioGridProps) {
  const visibleItems = items.slice(0, visibleCount);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {visibleItems.map((item) => (
          <PortfolioCard key={item.id} item={item} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-8 text-center">
          <button
            onClick={onLoadMore}
            className="px-6 py-3 bg-gold text-secondary-bg font-semibold rounded-lg hover:bg-gold/80 transition-colors"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}

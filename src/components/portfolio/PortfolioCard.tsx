import type { ArtworkItem } from '../../types';

interface PortfolioCardProps {
  item: ArtworkItem;
}

export function PortfolioCard({ item }: PortfolioCardProps) {
  return (
    <article className="bg-charcoal rounded-lg overflow-hidden">
      <img
        src={`${import.meta.env.BASE_URL}${item.imageUrl}`}
        alt={item.altText}
        className="w-full aspect-square object-cover"
        loading="lazy"
      />
      <div className="p-3">
        <p className="text-white font-medium text-sm">{item.artistName}</p>
        <p className="text-gray-400 text-sm">{item.artistHandle}</p>
      </div>
    </article>
  );
}

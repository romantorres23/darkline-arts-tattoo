import { ArtistFilterBarProps } from '../../types';

export function ArtistFilterBar({
  artists,
  selectedArtist,
  onFilterChange,
}: ArtistFilterBarProps) {
  return (
    <div
      className="flex flex-wrap gap-2 mb-6"
      role="group"
      aria-label="Filter artwork by artist"
    >
      <button
        type="button"
        onClick={() => onFilterChange(null)}
        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
          selectedArtist === null
            ? 'bg-gold text-secondary-bg'
            : 'bg-charcoal-light text-gray-100 hover:bg-charcoal hover:text-gold'
        }`}
        aria-pressed={selectedArtist === null}
      >
        All
      </button>
      {artists.map((artist) => (
        <button
          key={artist.name}
          type="button"
          onClick={() => onFilterChange(artist.name)}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
            selectedArtist === artist.name
              ? 'bg-gold text-secondary-bg'
              : 'bg-charcoal-light text-gray-100 hover:bg-charcoal hover:text-gold'
          }`}
          aria-pressed={selectedArtist === artist.name}
        >
          {artist.name}
        </button>
      ))}
    </div>
  );
}

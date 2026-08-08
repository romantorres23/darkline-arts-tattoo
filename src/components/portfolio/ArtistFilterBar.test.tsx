import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ArtistFilterBar } from './ArtistFilterBar';
import { Artist } from '../../types';

const mockArtists: Artist[] = [
  { name: 'Ivonne', handle: '@vonntattoos', instagramUrl: 'https://instagram.com/vonntattoos' },
  { name: 'Rob', handle: '@rawb_tattoos', instagramUrl: 'https://instagram.com/rawb_tattoos' },
];

describe('ArtistFilterBar', () => {
  it('renders an "All" button and a button for each artist', () => {
    render(
      <ArtistFilterBar
        artists={mockArtists}
        selectedArtist={null}
        onFilterChange={() => {}}
      />
    );

    expect(screen.getByRole('button', { name: 'All' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ivonne' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Rob' })).toBeInTheDocument();
  });

  it('highlights "All" button with gold styling when no artist is selected', () => {
    render(
      <ArtistFilterBar
        artists={mockArtists}
        selectedArtist={null}
        onFilterChange={() => {}}
      />
    );

    const allButton = screen.getByRole('button', { name: 'All' });
    expect(allButton).toHaveClass('bg-gold', 'text-secondary-bg');
    expect(allButton).toHaveAttribute('aria-pressed', 'true');
  });

  it('highlights the selected artist button with gold styling', () => {
    render(
      <ArtistFilterBar
        artists={mockArtists}
        selectedArtist="Ivonne"
        onFilterChange={() => {}}
      />
    );

    const ivonneButton = screen.getByRole('button', { name: 'Ivonne' });
    expect(ivonneButton).toHaveClass('bg-gold', 'text-secondary-bg');
    expect(ivonneButton).toHaveAttribute('aria-pressed', 'true');

    const allButton = screen.getByRole('button', { name: 'All' });
    expect(allButton).toHaveClass('bg-charcoal-light', 'text-gray-100');
    expect(allButton).toHaveAttribute('aria-pressed', 'false');
  });

  it('calls onFilterChange with null when "All" is clicked', () => {
    const onFilterChange = vi.fn();
    render(
      <ArtistFilterBar
        artists={mockArtists}
        selectedArtist="Ivonne"
        onFilterChange={onFilterChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'All' }));
    expect(onFilterChange).toHaveBeenCalledWith(null);
  });

  it('calls onFilterChange with artist name when an artist button is clicked', () => {
    const onFilterChange = vi.fn();
    render(
      <ArtistFilterBar
        artists={mockArtists}
        selectedArtist={null}
        onFilterChange={onFilterChange}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: 'Rob' }));
    expect(onFilterChange).toHaveBeenCalledWith('Rob');
  });

  it('renders with accessible group role and label', () => {
    render(
      <ArtistFilterBar
        artists={mockArtists}
        selectedArtist={null}
        onFilterChange={() => {}}
      />
    );

    expect(screen.getByRole('group', { name: /filter artwork by artist/i })).toBeInTheDocument();
  });
});

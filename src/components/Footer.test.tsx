import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

const mockProps = {
  studioAddress: '123 Main St, Upland, CA 91786',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=test',
  socialLinks: [
    { platform: 'Ivonne - Instagram', url: 'https://instagram.com/vonntattoos', icon: 'instagram' },
    { platform: 'Rob - Instagram', url: 'https://instagram.com/rawb_tattoos', icon: 'instagram' },
  ],
};

describe('Footer', () => {
  it('renders Google Maps iframe with minimum size attributes', () => {
    render(<Footer {...mockProps} />);
    const iframe = screen.getByTitle('Darkline Arts Tattoo location on Google Maps');

    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute('src', mockProps.mapEmbedUrl);
    expect(iframe.style.minWidth).toBe('300px');
    expect(iframe.style.minHeight).toBe('200px');
  });

  it('social links have target="_blank" and rel="noopener noreferrer"', () => {
    render(<Footer {...mockProps} />);

    mockProps.socialLinks.forEach((link) => {
      const anchor = screen.getByLabelText(`Follow us on ${link.platform}`);
      expect(anchor).toHaveAttribute('target', '_blank');
      expect(anchor).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('social links display platform names', () => {
    render(<Footer {...mockProps} />);

    mockProps.socialLinks.forEach((link) => {
      expect(screen.getByText(link.platform)).toBeInTheDocument();
    });
  });

  it('renders copyright with current year', () => {
    render(<Footer {...mockProps} />);
    const currentYear = new Date().getFullYear();

    expect(
      screen.getByText(`© ${currentYear} Darkline Arts Tattoo. All rights reserved.`)
    ).toBeInTheDocument();
  });

  it('shows plain text address when map iframe fails to load', () => {
    render(<Footer {...mockProps} />);
    const iframe = screen.getByTitle('Darkline Arts Tattoo location on Google Maps');

    // Simulate iframe error
    fireEvent.error(iframe);

    // Iframe should no longer be present
    expect(screen.queryByTitle('Darkline Arts Tattoo location on Google Maps')).not.toBeInTheDocument();

    // Fallback address should be displayed
    expect(screen.getByText(mockProps.studioAddress)).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

describe('Footer', () => {
  it('renders the studio logo', () => {
    render(<Footer />);
    const logo = screen.getByAltText('Darkline Arts Tattoo');
    expect(logo).toBeInTheDocument();
  });

  it('renders quick links', () => {
    render(<Footer />);
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Gallery')).toBeInTheDocument();
    expect(screen.getByText('Booking')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('renders contact information', () => {
    render(<Footer />);
    expect(screen.getByText('(555) 123-4567')).toBeInTheDocument();
    expect(screen.getByText('hello@darklineartstattoo.com')).toBeInTheDocument();
    expect(screen.getByText('Location provided upon booking')).toBeInTheDocument();
  });

  it('renders social links with proper attributes', () => {
    render(<Footer />);
    const igLink = screen.getByLabelText('Instagram - @vonntattoos');
    expect(igLink).toHaveAttribute('target', '_blank');
    expect(igLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders copyright with current year', () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    expect(
      screen.getByText(`\u00A9 ${currentYear} Darkline Arts Tattoo. All rights reserved.`)
    ).toBeInTheDocument();
  });
});

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HeroSection from './HeroSection';

describe('HeroSection', () => {
  it('renders the studio name heading', () => {
    render(<HeroSection />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('DARKLINE ARTS');
    expect(heading).toHaveTextContent('TATTOO');
  });

  it('displays Private Studio text', () => {
    render(<HeroSection />);
    expect(screen.getByText('Private Studio')).toBeInTheDocument();
  });

  it('displays By Appointment Only text', () => {
    render(<HeroSection />);
    expect(screen.getByText('By Appointment Only')).toBeInTheDocument();
  });

  it('renders the Book Your Appointment CTA', () => {
    render(<HeroSection />);
    expect(screen.getByText('Book Your Appointment')).toBeInTheDocument();
  });

  it('renders the background image', () => {
    render(<HeroSection />);
    const images = screen.getAllByAltText('Darkline Arts tattoo studio');
    expect(images.length).toBeGreaterThanOrEqual(1);
  });
});

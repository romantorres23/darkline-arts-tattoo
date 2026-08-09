import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Navbar } from './Navbar';

describe('Navbar', () => {
  it('renders nav links', () => {
    render(<Navbar />);

    expect(screen.getAllByText('Home').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('About').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Gallery').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Booking').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('Contact').length).toBeGreaterThanOrEqual(1);
  });

  it('renders the studio logo', () => {
    render(<Navbar />);
    const logo = screen.getByAltText('Darkline Arts Tattoo');
    expect(logo).toBeInTheDocument();
  });

  it('renders Book Appointment CTA', () => {
    render(<Navbar />);
    const cta = screen.getAllByText('Book Appointment');
    expect(cta.length).toBeGreaterThanOrEqual(1);
  });

  it('renders hamburger button with correct ARIA attributes', () => {
    render(<Navbar />);
    const hamburger = screen.getByLabelText('Open menu');

    expect(hamburger).toHaveAttribute('aria-expanded', 'false');
    expect(hamburger).toHaveAttribute('aria-controls', 'mobile-menu');
  });

  it('toggles mobile menu on hamburger click', () => {
    render(<Navbar />);
    const hamburger = screen.getByLabelText('Open menu');

    // Click to open
    fireEvent.click(hamburger);

    // ARIA expanded should be true
    const closeButton = screen.getByLabelText('Close menu');
    expect(closeButton).toHaveAttribute('aria-expanded', 'true');
  });
});

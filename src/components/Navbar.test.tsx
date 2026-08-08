import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Navbar } from './Navbar';

const mockSections = [
  { id: 'hero', label: 'Home' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'scheduling', label: 'Book' },
  { id: 'contact', label: 'Contact' },
];

describe('Navbar', () => {
  it('renders all section links', () => {
    render(<Navbar sections={mockSections} activeSection="hero" />);

    mockSections.forEach((section) => {
      const links = screen.getAllByText(section.label);
      expect(links.length).toBeGreaterThanOrEqual(1);
    });
  });

  it('renders the studio logo link', () => {
    render(<Navbar sections={mockSections} activeSection="hero" />);
    expect(screen.getByText('Darkline Arts')).toBeInTheDocument();
  });

  it('renders hamburger button with correct ARIA attributes', () => {
    render(<Navbar sections={mockSections} activeSection="hero" />);
    const hamburger = screen.getByLabelText('Open menu');

    expect(hamburger).toHaveAttribute('aria-expanded', 'false');
    expect(hamburger).toHaveAttribute('aria-controls', 'mobile-menu');
  });

  it('toggles mobile menu visibility on hamburger click', () => {
    render(<Navbar sections={mockSections} activeSection="hero" />);
    const hamburger = screen.getByLabelText('Open menu');

    // Menu should not be visible initially
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    // Click to open
    fireEvent.click(hamburger);
    expect(screen.getByRole('menu')).toBeInTheDocument();

    // ARIA expanded should be true
    const closeButton = screen.getByLabelText('Close menu');
    expect(closeButton).toHaveAttribute('aria-expanded', 'true');
  });

  it('closes mobile menu when a link is clicked', () => {
    render(<Navbar sections={mockSections} activeSection="hero" />);
    const hamburger = screen.getByLabelText('Open menu');

    // Open menu
    fireEvent.click(hamburger);
    expect(screen.getByRole('menu')).toBeInTheDocument();

    // Click a menu item
    const menuItems = screen.getAllByRole('menuitem');
    fireEvent.click(menuItems[0]);

    // Menu should close
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('highlights the active section link', () => {
    render(<Navbar sections={mockSections} activeSection="portfolio" />);

    // Open the mobile menu to access menu items
    const hamburger = screen.getByLabelText('Open menu');
    fireEvent.click(hamburger);

    const portfolioLink = screen.getAllByText('Portfolio');
    // At least one link should have the gold color class
    const hasGold = portfolioLink.some(
      (link) => link.className.includes('text-gold')
    );
    expect(hasGold).toBe(true);
  });

  it('mobile menu links have minimum 44x44px touch targets', () => {
    render(<Navbar sections={mockSections} activeSection="hero" />);
    const hamburger = screen.getByLabelText('Open menu');
    fireEvent.click(hamburger);

    const menuItems = screen.getAllByRole('menuitem');
    menuItems.forEach((item) => {
      expect(item.className).toContain('min-w-[44px]');
      expect(item.className).toContain('min-h-[44px]');
    });
  });

  it('hamburger button has minimum 44x44px touch target', () => {
    render(<Navbar sections={mockSections} activeSection="hero" />);
    const hamburger = screen.getByLabelText('Open menu');

    // w-11 = 44px, h-11 = 44px in Tailwind
    expect(hamburger.className).toContain('w-11');
    expect(hamburger.className).toContain('h-11');
  });
});

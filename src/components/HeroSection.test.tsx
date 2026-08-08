import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HeroSection from './HeroSection';

const mockProps = {
  studioName: 'Darkline Arts Tattoo',
  location: 'Upland, CA',
  businessHours: [
    { day: 'Monday', open: '10:00 AM', close: '6:00 PM' },
    { day: 'Tuesday', open: '10:00 AM', close: '6:00 PM' },
    { day: 'Wednesday', open: '10:00 AM', close: '6:00 PM' },
    { day: 'Thursday', open: '10:00 AM', close: '8:00 PM' },
    { day: 'Friday', open: '10:00 AM', close: '8:00 PM' },
    { day: 'Saturday', open: '11:00 AM', close: '5:00 PM' },
    { day: 'Sunday', open: 'Closed', close: 'Closed' },
  ],
};

describe('HeroSection', () => {
  it('renders the studio name as an h1 heading', () => {
    render(<HeroSection {...mockProps} />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Darkline Arts Tattoo');
  });

  it('displays the location text', () => {
    render(<HeroSection {...mockProps} />);
    expect(screen.getByText('Upland, CA')).toBeInTheDocument();
  });

  it('renders business hours for each day', () => {
    render(<HeroSection {...mockProps} />);
    for (const hours of mockProps.businessHours) {
      expect(screen.getByText(hours.day)).toBeInTheDocument();
    }
  });

  it('displays open and close times for each day', () => {
    render(<HeroSection {...mockProps} />);
    const listItems = screen.getAllByRole('listitem');
    expect(listItems).toHaveLength(mockProps.businessHours.length);

    for (const hours of mockProps.businessHours) {
      const dayElement = screen.getByText(hours.day);
      const listItem = dayElement.closest('li');
      expect(listItem).not.toBeNull();
      expect(listItem).toHaveTextContent(hours.open);
      expect(listItem).toHaveTextContent(hours.close);
    }
  });
});

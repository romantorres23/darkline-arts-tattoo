import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the studio name', () => {
    render(<App />);
    expect(screen.getByText('Darkline Arts Tattoo')).toBeInTheDocument();
  });
});

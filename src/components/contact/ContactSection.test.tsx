import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ContactSection } from './ContactSection';

beforeEach(() => {
  vi.restoreAllMocks();
});

describe('ContactSection', () => {
  describe('field rendering', () => {
    it('renders all required field labels with required marker', () => {
      render(<ContactSection />);

      const nameLabel = screen.getByText('Name');
      const emailLabel = screen.getByText('Email');
      const conceptLabel = screen.getByText('Concept Description');
      const placementLabel = screen.getByText('Placement');

      expect(nameLabel).toBeInTheDocument();
      expect(emailLabel).toBeInTheDocument();
      expect(conceptLabel).toBeInTheDocument();
      expect(placementLabel).toBeInTheDocument();

      // Each required label's parent should contain the * marker
      expect(nameLabel.closest('label')?.textContent).toContain('*');
      expect(emailLabel.closest('label')?.textContent).toContain('*');
      expect(conceptLabel.closest('label')?.textContent).toContain('*');
      expect(placementLabel.closest('label')?.textContent).toContain('*');
    });

    it('renders optional field labels without required marker', () => {
      render(<ContactSection />);

      const phoneLabel = screen.getByText('Phone');
      const artistLabel = screen.getByText('Artist Preference');

      expect(phoneLabel).toBeInTheDocument();
      expect(artistLabel).toBeInTheDocument();

      // Optional labels should contain "(optional)" text, not the * marker
      expect(phoneLabel.closest('label')?.textContent).toContain('(optional)');
      expect(artistLabel.closest('label')?.textContent).toContain('(optional)');
      expect(phoneLabel.closest('label')?.querySelector('.text-crimson')).toBeNull();
      expect(artistLabel.closest('label')?.querySelector('.text-crimson')).toBeNull();
    });
  });

  describe('validation errors on blur', () => {
    it('shows validation error when Name field is blurred empty', () => {
      render(<ContactSection />);

      const nameInput = screen.getByPlaceholderText('Your full name');
      fireEvent.blur(nameInput);

      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });

    it('shows validation error for invalid email on blur', () => {
      render(<ContactSection />);

      const emailInput = screen.getByPlaceholderText('your@email.com');
      fireEvent.change(emailInput, { target: { value: 'notanemail' } });
      fireEvent.blur(emailInput);

      expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
    });
  });

  describe('successful submission', () => {
    it('shows "Message Sent!" confirmation on successful submission', async () => {
      vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
        ok: true,
        json: async () => ({ success: true }),
      } as Response);

      render(<ContactSection />);

      // Fill required fields
      fireEvent.change(screen.getByPlaceholderText('Your full name'), {
        target: { value: 'John Doe' },
      });
      fireEvent.change(screen.getByPlaceholderText('your@email.com'), {
        target: { value: 'john@example.com' },
      });
      fireEvent.change(
        screen.getByPlaceholderText(
          'Describe your tattoo idea, style preferences, reference images, etc.'
        ),
        { target: { value: 'A dragon tattoo on my back' } }
      );
      fireEvent.change(
        screen.getByPlaceholderText('e.g., Left forearm, Upper back, Right shoulder'),
        { target: { value: 'Upper back' } }
      );

      // Submit the form
      fireEvent.click(screen.getByRole('button', { name: /send message/i }));

      await waitFor(() => {
        expect(screen.getByText('Message Sent!')).toBeInTheDocument();
      });
    });
  });

  describe('failed submission', () => {
    it('shows error message with "Try Again" button on failed submission', async () => {
      vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network error'));

      render(<ContactSection />);

      // Fill required fields
      fireEvent.change(screen.getByPlaceholderText('Your full name'), {
        target: { value: 'John Doe' },
      });
      fireEvent.change(screen.getByPlaceholderText('your@email.com'), {
        target: { value: 'john@example.com' },
      });
      fireEvent.change(
        screen.getByPlaceholderText(
          'Describe your tattoo idea, style preferences, reference images, etc.'
        ),
        { target: { value: 'A dragon tattoo on my back' } }
      );
      fireEvent.change(
        screen.getByPlaceholderText('e.g., Left forearm, Upper back, Right shoulder'),
        { target: { value: 'Upper back' } }
      );

      // Submit the form
      fireEvent.click(screen.getByRole('button', { name: /send message/i }));

      await waitFor(() => {
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /try again/i })).toBeInTheDocument();
      });
    });

    it('preserves form data after failed submission', async () => {
      vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network error'));

      render(<ContactSection />);

      // Fill required fields with specific values
      fireEvent.change(screen.getByPlaceholderText('Your full name'), {
        target: { value: 'Jane Smith' },
      });
      fireEvent.change(screen.getByPlaceholderText('your@email.com'), {
        target: { value: 'jane@test.org' },
      });
      fireEvent.change(
        screen.getByPlaceholderText(
          'Describe your tattoo idea, style preferences, reference images, etc.'
        ),
        { target: { value: 'A floral sleeve design' } }
      );
      fireEvent.change(
        screen.getByPlaceholderText('e.g., Left forearm, Upper back, Right shoulder'),
        { target: { value: 'Left forearm' } }
      );

      // Submit the form
      fireEvent.click(screen.getByRole('button', { name: /send message/i }));

      // Wait for error state
      await waitFor(() => {
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
      });

      // Verify form data is preserved
      expect(screen.getByPlaceholderText('Your full name')).toHaveValue('Jane Smith');
      expect(screen.getByPlaceholderText('your@email.com')).toHaveValue('jane@test.org');
      expect(
        screen.getByPlaceholderText(
          'Describe your tattoo idea, style preferences, reference images, etc.'
        )
      ).toHaveValue('A floral sleeve design');
      expect(
        screen.getByPlaceholderText('e.g., Left forearm, Upper back, Right shoulder')
      ).toHaveValue('Left forearm');
    });
  });
});

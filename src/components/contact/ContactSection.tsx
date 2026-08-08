import { useState } from 'react';
import { ContactFormData } from '../../types';
import {
  validateRequired,
  validateMaxLength,
  validateEmail,
  validatePhone,
} from '../../utils/validation';

const MAX_LENGTHS = {
  name: 100,
  email: 254,
  concept: 2000,
  placement: 200,
  phone: 20,
} as const;

const initialFormData: ContactFormData = {
  name: '',
  email: '',
  concept: '',
  placement: '',
  phone: '',
  artistPreference: 'No Preference',
};

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

function validateField(field: keyof ContactFormData, value: string): string | null {
  switch (field) {
    case 'name': {
      const required = validateRequired(value, 'Name');
      if (required) return required;
      return validateMaxLength(value, MAX_LENGTHS.name, 'Name');
    }
    case 'email': {
      const required = validateRequired(value, 'Email');
      if (required) return required;
      const maxLen = validateMaxLength(value, MAX_LENGTHS.email, 'Email');
      if (maxLen) return maxLen;
      return validateEmail(value);
    }
    case 'concept': {
      const required = validateRequired(value, 'Concept Description');
      if (required) return required;
      return validateMaxLength(value, MAX_LENGTHS.concept, 'Concept Description');
    }
    case 'placement': {
      const required = validateRequired(value, 'Placement');
      if (required) return required;
      return validateMaxLength(value, MAX_LENGTHS.placement, 'Placement');
    }
    case 'phone': {
      if (!value || value.trim().length === 0) return null;
      const maxLen = validateMaxLength(value, MAX_LENGTHS.phone, 'Phone');
      if (maxLen) return maxLen;
      return validatePhone(value);
    }
    case 'artistPreference':
      return null;
    default:
      return null;
  }
}

function validateAllFields(formData: ContactFormData): Record<string, string> {
  const errors: Record<string, string> = {};
  const requiredFields: (keyof ContactFormData)[] = ['name', 'email', 'concept', 'placement'];
  const optionalFields: (keyof ContactFormData)[] = ['phone'];

  for (const field of requiredFields) {
    const error = validateField(field, formData[field] || '');
    if (error) errors[field] = error;
  }

  for (const field of optionalFields) {
    const error = validateField(field, formData[field] || '');
    if (error) errors[field] = error;
  }

  return errors;
}

async function submitToWeb3Forms(formData: ContactFormData): Promise<void> {
  const payload = {
    access_key: import.meta.env.VITE_WEB3FORMS_KEY,
    subject: 'New Contact from Darkline Arts Tattoo',
    from_name: 'Darkline Arts Website',
    name: formData.name,
    email: formData.email,
    concept: formData.concept,
    placement: formData.placement,
    phone: formData.phone || '',
    artist_preference: formData.artistPreference || 'No Preference',
  };

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Submission failed. Please try again.');
  }
}

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (
    field: keyof ContactFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user types
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleBlur = (field: keyof ContactFormData) => {
    const value = formData[field] || '';
    const error = validateField(field, value);
    if (error) {
      setErrors((prev) => ({ ...prev, [field]: error }));
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateAllFields(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    try {
      await submitToWeb3Forms(formData);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const handleRetry = async () => {
    setStatus('submitting');
    try {
      await submitToWeb3Forms(formData);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <section id="contact" className="py-20 bg-primary-bg">
        <div className="max-w-2xl mx-auto px-4">
          <div
            className="bg-charcoal border border-gold rounded-lg p-8 text-center"
            role="alert"
          >
            <h2 className="text-2xl font-display font-bold text-gold mb-4">
              Message Sent!
            </h2>
            <p className="text-gray-300">
              Thank you for reaching out. We'll get back to you as soon as
              possible.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 bg-primary-bg">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-display font-bold text-gold mb-8 text-center">
          Get in Touch
        </h2>

        {status === 'error' && (
          <div
            className="bg-crimson/10 border border-crimson rounded-lg p-4 mb-6"
            role="alert"
          >
            <p className="text-crimson font-medium mb-2">
              Something went wrong. Please try again or contact us directly at{' '}
              <a
                href="mailto:tromantorres@gmail.com"
                className="underline text-gold"
              >
                tromantorres@gmail.com
              </a>
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="bg-crimson text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Try Again
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          {/* Name */}
          <div>
            <label
              htmlFor="contact-name"
              className="text-gray-300 text-sm font-medium mb-1 block"
            >
              Name <span className="text-crimson">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name')}
              maxLength={MAX_LENGTHS.name}
              className="w-full bg-charcoal border border-charcoal-light rounded-lg px-4 py-3 text-gray-100 focus:border-gold focus:outline-none"
              placeholder="Your full name"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                className="text-crimson text-sm mt-1"
                role="alert"
              >
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="contact-email"
              className="text-gray-300 text-sm font-medium mb-1 block"
            >
              Email <span className="text-crimson">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              maxLength={MAX_LENGTHS.email}
              className="w-full bg-charcoal border border-charcoal-light rounded-lg px-4 py-3 text-gray-100 focus:border-gold focus:outline-none"
              placeholder="your@email.com"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                className="text-crimson text-sm mt-1"
                role="alert"
              >
                {errors.email}
              </p>
            )}
          </div>

          {/* Concept Description */}
          <div>
            <label
              htmlFor="contact-concept"
              className="text-gray-300 text-sm font-medium mb-1 block"
            >
              Concept Description <span className="text-crimson">*</span>
            </label>
            <textarea
              id="contact-concept"
              value={formData.concept}
              onChange={(e) => handleChange('concept', e.target.value)}
              onBlur={() => handleBlur('concept')}
              maxLength={MAX_LENGTHS.concept}
              rows={5}
              className="w-full bg-charcoal border border-charcoal-light rounded-lg px-4 py-3 text-gray-100 focus:border-gold focus:outline-none resize-y"
              placeholder="Describe your tattoo idea, style preferences, reference images, etc."
              aria-invalid={errors.concept ? true : undefined}
              aria-describedby={
                errors.concept ? 'contact-concept-error' : 'contact-concept-count'
              }
            />
            <div className="flex justify-between mt-1">
              {errors.concept ? (
                <p
                  id="contact-concept-error"
                  className="text-crimson text-sm"
                  role="alert"
                >
                  {errors.concept}
                </p>
              ) : (
                <span />
              )}
              <span id="contact-concept-count" className="text-gray-400 text-xs">
                {formData.concept.length}/{MAX_LENGTHS.concept}
              </span>
            </div>
          </div>

          {/* Placement */}
          <div>
            <label
              htmlFor="contact-placement"
              className="text-gray-300 text-sm font-medium mb-1 block"
            >
              Placement <span className="text-crimson">*</span>
            </label>
            <input
              id="contact-placement"
              type="text"
              value={formData.placement}
              onChange={(e) => handleChange('placement', e.target.value)}
              onBlur={() => handleBlur('placement')}
              maxLength={MAX_LENGTHS.placement}
              className="w-full bg-charcoal border border-charcoal-light rounded-lg px-4 py-3 text-gray-100 focus:border-gold focus:outline-none"
              placeholder="e.g., Left forearm, Upper back, Right shoulder"
              aria-invalid={errors.placement ? true : undefined}
              aria-describedby={
                errors.placement ? 'contact-placement-error' : undefined
              }
            />
            {errors.placement && (
              <p
                id="contact-placement-error"
                className="text-crimson text-sm mt-1"
                role="alert"
              >
                {errors.placement}
              </p>
            )}
          </div>

          {/* Phone (optional) */}
          <div>
            <label
              htmlFor="contact-phone"
              className="text-gray-300 text-sm font-medium mb-1 block"
            >
              Phone <span className="text-gray-500">(optional)</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              value={formData.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              onBlur={() => handleBlur('phone')}
              maxLength={MAX_LENGTHS.phone}
              className="w-full bg-charcoal border border-charcoal-light rounded-lg px-4 py-3 text-gray-100 focus:border-gold focus:outline-none"
              placeholder="+1 555-123-4567"
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            />
            {errors.phone && (
              <p
                id="contact-phone-error"
                className="text-crimson text-sm mt-1"
                role="alert"
              >
                {errors.phone}
              </p>
            )}
          </div>

          {/* Artist Preference (optional) */}
          <div>
            <label
              htmlFor="contact-artist"
              className="text-gray-300 text-sm font-medium mb-1 block"
            >
              Artist Preference <span className="text-gray-500">(optional)</span>
            </label>
            <select
              id="contact-artist"
              value={formData.artistPreference || 'No Preference'}
              onChange={(e) => handleChange('artistPreference', e.target.value)}
              className="w-full bg-charcoal border border-charcoal-light rounded-lg px-4 py-3 text-gray-100 focus:border-gold focus:outline-none"
            >
              <option value="No Preference">No Preference</option>
              <option value="Ivonne">Ivonne</option>
              <option value="Rob">Rob</option>
            </select>
          </div>

          {/* Submit */}
          <div>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full bg-gold text-secondary-bg px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {status === 'submitting' && (
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              )}
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

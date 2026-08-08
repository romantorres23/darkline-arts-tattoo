import { useReducer } from 'react';
import { SchedulingFormData, SchedulingStep } from '../../types';
import {
  validateRequired,
  validateMaxLength,
  validateDateRange,
} from '../../utils/validation';
import { StepIndicator } from './StepIndicator';
import { ArtistSelectStep } from './ArtistSelectStep';
import { TattooDetailsStep } from './TattooDetailsStep';
import { DateSelectStep } from './DateSelectStep';
import { ConfirmationStep } from './ConfirmationStep';

const steps: SchedulingStep[] = ['artist', 'details', 'date', 'confirmation'];

const initialFormData: SchedulingFormData = {
  artistPreference: 'No Preference',
  tattooStyle: '',
  tattooPlacement: '',
  tattooSize: 'Small (under 2 inches)',
  preferredDate: '',
};

interface FormState {
  formData: SchedulingFormData;
  currentStep: SchedulingStep;
  errors: Record<string, string>;
  isSubmitting: boolean;
  submitError: string | null;
  isSubmitted: boolean;
}

type FormAction =
  | { type: 'UPDATE_FIELD'; field: keyof SchedulingFormData; value: string }
  | { type: 'SET_ERRORS'; errors: Record<string, string> }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS' }
  | { type: 'SUBMIT_ERROR'; error: string }
  | { type: 'DISMISS' };

const initialState: FormState = {
  formData: initialFormData,
  currentStep: 'artist',
  errors: {},
  isSubmitting: false,
  submitError: null,
  isSubmitted: false,
};

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return {
        ...state,
        formData: { ...state.formData, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: '' },
        submitError: null,
      };
    case 'SET_ERRORS':
      return { ...state, errors: action.errors };
    case 'NEXT_STEP': {
      const currentIndex = steps.indexOf(state.currentStep);
      if (currentIndex < steps.length - 1) {
        return {
          ...state,
          currentStep: steps[currentIndex + 1],
          errors: {},
        };
      }
      return state;
    }
    case 'PREV_STEP': {
      const currentIndex = steps.indexOf(state.currentStep);
      if (currentIndex > 0) {
        return {
          ...state,
          currentStep: steps[currentIndex - 1],
          errors: {},
        };
      }
      return state;
    }
    case 'SUBMIT_START':
      return { ...state, isSubmitting: true, submitError: null };
    case 'SUBMIT_SUCCESS':
      return {
        ...state,
        isSubmitting: false,
        isSubmitted: true,
        currentStep: 'confirmation',
      };
    case 'SUBMIT_ERROR':
      return { ...state, isSubmitting: false, submitError: action.error };
    case 'DISMISS':
      return { ...initialState };
    default:
      return state;
  }
}

function validateArtistStep(formData: SchedulingFormData): Record<string, string> {
  const errors: Record<string, string> = {};
  const artistError = validateRequired(formData.artistPreference, 'Artist preference');
  if (artistError) errors.artistPreference = artistError;
  return errors;
}

function validateDetailsStep(formData: SchedulingFormData): Record<string, string> {
  const errors: Record<string, string> = {};

  const styleRequired = validateRequired(formData.tattooStyle, 'Tattoo style');
  if (styleRequired) {
    errors.tattooStyle = styleRequired;
  } else {
    const styleMax = validateMaxLength(formData.tattooStyle, 200, 'Tattoo style');
    if (styleMax) errors.tattooStyle = styleMax;
  }

  const placementRequired = validateRequired(formData.tattooPlacement, 'Placement');
  if (placementRequired) {
    errors.tattooPlacement = placementRequired;
  } else {
    const placementMax = validateMaxLength(formData.tattooPlacement, 100, 'Placement');
    if (placementMax) errors.tattooPlacement = placementMax;
  }

  const sizeRequired = validateRequired(formData.tattooSize, 'Size');
  if (sizeRequired) errors.tattooSize = sizeRequired;

  return errors;
}

function validateDateStep(formData: SchedulingFormData): Record<string, string> {
  const errors: Record<string, string> = {};

  const dateRequired = validateRequired(formData.preferredDate, 'Preferred date');
  if (dateRequired) {
    errors.preferredDate = dateRequired;
  } else {
    const dateRange = validateDateRange(formData.preferredDate);
    if (dateRange) errors.preferredDate = dateRange;
  }

  return errors;
}

function validateStep(step: SchedulingStep, formData: SchedulingFormData): Record<string, string> {
  switch (step) {
    case 'artist':
      return validateArtistStep(formData);
    case 'details':
      return validateDetailsStep(formData);
    case 'date':
      return validateDateStep(formData);
    default:
      return {};
  }
}

async function submitToWeb3Forms(formData: SchedulingFormData): Promise<void> {
  const payload = {
    access_key: import.meta.env.VITE_WEB3FORMS_KEY,
    subject: 'New Consultation Request - Darkline Arts Tattoo',
    from_name: 'Darkline Arts Scheduling',
    artist_preference: formData.artistPreference,
    tattoo_style: formData.tattooStyle,
    tattoo_placement: formData.tattooPlacement,
    tattoo_size: formData.tattooSize,
    preferred_date: formData.preferredDate,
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

export function SchedulingSection() {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const handleUpdate = (field: keyof SchedulingFormData, value: string) => {
    dispatch({ type: 'UPDATE_FIELD', field, value });
  };

  const handleNext = async () => {
    const errors = validateStep(state.currentStep, state.formData);
    if (Object.keys(errors).length > 0) {
      dispatch({ type: 'SET_ERRORS', errors });
      return;
    }

    // If on the date step, submit the form before advancing
    if (state.currentStep === 'date') {
      dispatch({ type: 'SUBMIT_START' });
      try {
        await submitToWeb3Forms(state.formData);
        dispatch({ type: 'SUBMIT_SUCCESS' });
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : 'Something went wrong. Please try again.';
        dispatch({ type: 'SUBMIT_ERROR', error: message });
      }
      return;
    }

    dispatch({ type: 'NEXT_STEP' });
  };

  const handleBack = () => {
    dispatch({ type: 'PREV_STEP' });
  };

  const handleDismiss = () => {
    dispatch({ type: 'DISMISS' });
  };

  const handleRetry = async () => {
    dispatch({ type: 'SUBMIT_START' });
    try {
      await submitToWeb3Forms(state.formData);
      dispatch({ type: 'SUBMIT_SUCCESS' });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.';
      dispatch({ type: 'SUBMIT_ERROR', error: message });
    }
  };

  return (
    <section id="scheduling" className="py-20 bg-charcoal">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-display font-bold text-gold mb-8 text-center">
          Book a Consultation
        </h2>

        <StepIndicator currentStep={state.currentStep} steps={steps} />

        {state.submitError && (
          <div
            className="bg-crimson/10 border border-crimson rounded-lg p-4 mb-6"
            role="alert"
          >
            <p className="text-crimson font-medium">{state.submitError}</p>
            <button
              type="button"
              onClick={handleRetry}
              disabled={state.isSubmitting}
              className="mt-2 bg-crimson text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {state.isSubmitting ? 'Submitting...' : 'Try Again'}
            </button>
          </div>
        )}

        {state.currentStep === 'artist' && (
          <ArtistSelectStep
            formData={state.formData}
            errors={state.errors}
            onUpdate={handleUpdate}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {state.currentStep === 'details' && (
          <TattooDetailsStep
            formData={state.formData}
            errors={state.errors}
            onUpdate={handleUpdate}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {state.currentStep === 'date' && (
          <DateSelectStep
            formData={state.formData}
            errors={state.errors}
            onUpdate={handleUpdate}
            onNext={handleNext}
            onBack={handleBack}
          />
        )}

        {state.currentStep === 'confirmation' && state.isSubmitted && (
          <div>
            <ConfirmationStep formData={state.formData} />
            <div className="flex justify-center mt-6">
              <button
                type="button"
                onClick={handleDismiss}
                className="bg-gold text-secondary-bg px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Book Another Consultation
              </button>
            </div>
          </div>
        )}

        {state.isSubmitting && state.currentStep === 'date' && (
          <div className="flex justify-center mt-4" aria-live="polite">
            <p className="text-gray-300">Submitting your request...</p>
          </div>
        )}
      </div>
    </section>
  );
}

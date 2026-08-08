import { SchedulingStepProps } from '../../types';

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getMinDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return formatDate(tomorrow);
}

function getMaxDate(): string {
  const maxDate = new Date();
  maxDate.setDate(maxDate.getDate() + 90);
  return formatDate(maxDate);
}

export function DateSelectStep({
  formData,
  errors,
  onUpdate,
  onNext,
  onBack,
}: SchedulingStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="preferredDate"
          className="text-gray-300 text-sm font-medium mb-1 block"
        >
          Preferred Consultation Date
        </label>
        <input
          id="preferredDate"
          type="date"
          value={formData.preferredDate}
          onChange={(e) => onUpdate('preferredDate', e.target.value)}
          min={getMinDate()}
          max={getMaxDate()}
          className="w-full bg-charcoal border border-charcoal-light rounded-lg px-4 py-3 text-gray-100 focus:border-gold focus:outline-none"
          aria-invalid={errors.preferredDate ? true : undefined}
          aria-describedby={errors.preferredDate ? 'date-error' : undefined}
        />
        {errors.preferredDate && (
          <p id="date-error" className="text-crimson text-sm mt-1" role="alert">
            {errors.preferredDate}
          </p>
        )}
        <p className="text-gray-400 text-xs mt-2">
          Select a date between 1 and 90 days from today.
        </p>
      </div>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="bg-charcoal-light text-gray-100 px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onNext}
          className="bg-gold text-secondary-bg px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Next
        </button>
      </div>
    </div>
  );
}

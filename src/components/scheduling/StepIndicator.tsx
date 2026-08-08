import { SchedulingStep } from '../../types';

interface StepIndicatorProps {
  currentStep: SchedulingStep;
  steps: SchedulingStep[];
}

const stepLabels: Record<SchedulingStep, string> = {
  artist: 'Artist',
  details: 'Details',
  date: 'Date',
  confirmation: 'Confirmation',
};

export function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  const currentIndex = steps.indexOf(currentStep);

  return (
    <div className="flex items-center justify-center mb-8" aria-label="Form progress">
      {steps.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isActive = isCompleted || isCurrent;

        return (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  isActive
                    ? 'bg-gold text-secondary-bg'
                    : 'bg-charcoal-light text-gray-400'
                }`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                {index + 1}
              </div>
              <span
                className={`text-xs mt-1 ${
                  isActive ? 'text-gold' : 'text-gray-400'
                }`}
              >
                {stepLabels[step]}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-8 sm:w-12 h-0.5 mx-1 ${
                  index < currentIndex ? 'bg-gold' : 'bg-charcoal-light'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

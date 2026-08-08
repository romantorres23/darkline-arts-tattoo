import { SchedulingStepProps, TattooSize } from '../../types';

const sizeOptions: TattooSize[] = [
  'Small (under 2 inches)',
  'Medium (2–5 inches)',
  'Large (5–8 inches)',
  'Extra Large (over 8 inches)',
];

const STYLE_MAX_LENGTH = 200;
const PLACEMENT_MAX_LENGTH = 100;

export function TattooDetailsStep({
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
          htmlFor="tattooStyle"
          className="text-gray-300 text-sm font-medium mb-1 block"
        >
          Tattoo Style
        </label>
        <input
          id="tattooStyle"
          type="text"
          value={formData.tattooStyle}
          onChange={(e) => onUpdate('tattooStyle', e.target.value)}
          maxLength={STYLE_MAX_LENGTH}
          className="w-full bg-charcoal border border-charcoal-light rounded-lg px-4 py-3 text-gray-100 focus:border-gold focus:outline-none"
          placeholder="e.g., Traditional Japanese, Blackwork, Watercolor"
          aria-invalid={errors.tattooStyle ? true : undefined}
          aria-describedby={
            errors.tattooStyle ? 'style-error' : 'style-count'
          }
        />
        <div className="flex justify-between mt-1">
          {errors.tattooStyle ? (
            <p id="style-error" className="text-crimson text-sm" role="alert">
              {errors.tattooStyle}
            </p>
          ) : (
            <span />
          )}
          <span id="style-count" className="text-gray-400 text-xs">
            {formData.tattooStyle.length}/{STYLE_MAX_LENGTH}
          </span>
        </div>
      </div>

      <div>
        <label
          htmlFor="tattooPlacement"
          className="text-gray-300 text-sm font-medium mb-1 block"
        >
          Placement
        </label>
        <input
          id="tattooPlacement"
          type="text"
          value={formData.tattooPlacement}
          onChange={(e) => onUpdate('tattooPlacement', e.target.value)}
          maxLength={PLACEMENT_MAX_LENGTH}
          className="w-full bg-charcoal border border-charcoal-light rounded-lg px-4 py-3 text-gray-100 focus:border-gold focus:outline-none"
          placeholder="e.g., Left forearm, Upper back, Right shoulder"
          aria-invalid={errors.tattooPlacement ? true : undefined}
          aria-describedby={
            errors.tattooPlacement ? 'placement-error' : 'placement-count'
          }
        />
        <div className="flex justify-between mt-1">
          {errors.tattooPlacement ? (
            <p id="placement-error" className="text-crimson text-sm" role="alert">
              {errors.tattooPlacement}
            </p>
          ) : (
            <span />
          )}
          <span id="placement-count" className="text-gray-400 text-xs">
            {formData.tattooPlacement.length}/{PLACEMENT_MAX_LENGTH}
          </span>
        </div>
      </div>

      <div>
        <label
          htmlFor="tattooSize"
          className="text-gray-300 text-sm font-medium mb-1 block"
        >
          Size
        </label>
        <select
          id="tattooSize"
          value={formData.tattooSize}
          onChange={(e) => onUpdate('tattooSize', e.target.value)}
          className="w-full bg-charcoal border border-charcoal-light rounded-lg px-4 py-3 text-gray-100 focus:border-gold focus:outline-none"
          aria-invalid={errors.tattooSize ? true : undefined}
          aria-describedby={errors.tattooSize ? 'size-error' : undefined}
        >
          {sizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        {errors.tattooSize && (
          <p id="size-error" className="text-crimson text-sm mt-1" role="alert">
            {errors.tattooSize}
          </p>
        )}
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

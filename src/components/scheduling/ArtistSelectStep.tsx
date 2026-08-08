import { SchedulingStepProps } from '../../types';

const artistOptions = ['Ivonne', 'Rob', 'No Preference'] as const;

export function ArtistSelectStep({
  formData,
  errors,
  onUpdate,
  onNext,
}: SchedulingStepProps) {
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="text-gray-300 text-sm font-medium mb-3">
          Select your preferred artist
        </legend>
        <div className="space-y-3">
          {artistOptions.map((artist) => (
            <label
              key={artist}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="radio"
                name="artistPreference"
                value={artist}
                checked={formData.artistPreference === artist}
                onChange={(e) => onUpdate('artistPreference', e.target.value)}
                className="w-5 h-5 text-gold bg-charcoal border-charcoal-light focus:ring-gold focus:ring-2"
                aria-invalid={errors.artistPreference ? true : undefined}
                aria-describedby={
                  errors.artistPreference ? 'artist-error' : undefined
                }
              />
              <span className="text-gray-100 group-hover:text-gold transition-colors">
                {artist}
              </span>
            </label>
          ))}
        </div>
        {errors.artistPreference && (
          <p id="artist-error" className="text-crimson text-sm mt-1" role="alert">
            {errors.artistPreference}
          </p>
        )}
      </fieldset>

      <div className="flex justify-end">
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

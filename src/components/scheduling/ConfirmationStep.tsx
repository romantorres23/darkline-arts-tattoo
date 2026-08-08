import { SchedulingFormData } from '../../types';

interface ConfirmationStepProps {
  formData: SchedulingFormData;
}

export function ConfirmationStep({ formData }: ConfirmationStepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-gold text-xl font-medium mb-2">
          Your consultation request has been submitted!
        </h3>
        <p className="text-gray-300">
          Here&apos;s a summary of your request:
        </p>
      </div>

      <div className="bg-charcoal rounded-lg p-6 space-y-4">
        <div>
          <h4 className="text-gold text-sm font-medium mb-1">
            Artist Preference
          </h4>
          <p className="text-gray-100">{formData.artistPreference}</p>
        </div>

        <div>
          <h4 className="text-gold text-sm font-medium mb-1">Tattoo Style</h4>
          <p className="text-gray-100">{formData.tattooStyle}</p>
        </div>

        <div>
          <h4 className="text-gold text-sm font-medium mb-1">Placement</h4>
          <p className="text-gray-100">{formData.tattooPlacement}</p>
        </div>

        <div>
          <h4 className="text-gold text-sm font-medium mb-1">Size</h4>
          <p className="text-gray-100">{formData.tattooSize}</p>
        </div>

        <div>
          <h4 className="text-gold text-sm font-medium mb-1">
            Preferred Date
          </h4>
          <p className="text-gray-100">{formData.preferredDate}</p>
        </div>
      </div>
    </div>
  );
}

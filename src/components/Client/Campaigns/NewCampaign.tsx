import { useState } from 'react';
import type { Campaign } from '../../../types';
import { Card } from '../../common/Card';
import { CampaignSteps } from './CampaignSteps';
import { CampaignDetailsStep } from './CampaignDetailsStep';
import { ConfigureCampaignStep } from './ConfigureCampaignStep';
import { FiX } from 'react-icons/fi';
import { useData } from '../../../contexts/DataContext';
import { calculateCost } from '../../../utils/calculator';

interface NewCampaignProps {
  onClose: () => void;
  onSubmit: (campaign: Campaign) => void;
}

export const NewCampaign = ({ onClose, onSubmit }: NewCampaignProps) => {
  const { media } = useData();
  const [currentStep, setCurrentStep] = useState(1);
  const [campaignName, setCampaignName] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<typeof media>([]);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [city, setCity] = useState('');
  const [spots, setSpots] = useState(1);
  const [screens, setScreens] = useState(10);

  const steps = ['Campaign Details', 'Configure Campaign', 'Review & Submit'];

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinalSubmit = () => {
    if (!campaignName || !startDate || !endDate || !city || selectedMedia.length === 0) {
      return;
    }

    const result = calculateCost({
      startDate,
      endDate,
      city,
      spots,
      screens,
    });

    const campaign: Campaign = {
      id: `campaign-${Date.now()}`,
      name: campaignName,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString(),
      city,
      screens,
      spots,
      status: 'pending',
      totalCost: result.totalCost,
      estimatedViews: result.estimatedViews,
      estimatedImpressions: result.estimatedImpressions,
      mediaIds: selectedMedia.map(m => m.id),
      createdAt: new Date().toISOString(),
    };

    onSubmit(campaign);
    onClose();
  };

  // Show dark configure page for step 2 - full screen overlay
  if (currentStep === 2) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <ConfigureCampaignStep
          city={city}
          setCity={setCity}
          spots={spots}
          setSpots={setSpots}
          screens={screens}
          setScreens={setScreens}
          onBack={handleBack}
          onSubmit={handleNext}
          onClose={onClose}
        />
      </div>
    );
  }

  // Step 1 and 3 in modal
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in" gradient>
        <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-100">
          <div>
            <h2 className="text-3xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Create Campaign - Request Invoice
            </h2>
            <p className="mt-2 text-sm text-gray-600 bg-blue-50 px-4 py-2 rounded-lg inline-block">
              Submit campaign for admin review and invoice generation
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all duration-200"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        <CampaignSteps currentStep={currentStep} steps={steps} />

        {currentStep === 1 && (
          <CampaignDetailsStep
            campaignName={campaignName}
            setCampaignName={setCampaignName}
            selectedMedia={selectedMedia}
            setSelectedMedia={setSelectedMedia}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            availableMedia={media}
            onNext={handleNext}
          />
        )}

        {currentStep === 3 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Step 3: Review & Submit</h3>
            <div className="space-y-4">
              <Card className="bg-gray-50">
                <h4 className="font-semibold text-gray-900 mb-4">Campaign Summary</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Campaign Name:</span>
                    <span className="font-semibold text-gray-900">{campaignName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">City:</span>
                    <span className="font-semibold text-gray-900">{city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Screens:</span>
                    <span className="font-semibold text-gray-900">{screens}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Spots:</span>
                    <span className="font-semibold text-gray-900">{spots}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Dates:</span>
                    <span className="font-semibold text-gray-900">
                      {startDate?.toLocaleDateString()} - {endDate?.toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Media Files:</span>
                    <span className="font-semibold text-gray-900">{selectedMedia.length} file(s)</span>
                  </div>
                </div>
              </Card>
            </div>
            <div className="flex justify-between items-center pt-4 border-t border-gray-200">
              <button
                onClick={handleBack}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={handleFinalSubmit}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-blue-800 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                Submit Campaign
              </button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

import { FiCheck } from 'react-icons/fi';

interface CampaignStepsProps {
  currentStep: number;
  steps: string[];
}

export const CampaignSteps = ({ currentStep, steps }: CampaignStepsProps) => {
  return (
    <div className="flex items-center justify-center mb-8">
      <div className="flex items-center space-x-4">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;
          const isLast = index === steps.length - 1;

          return (
            <div key={index} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`
                    w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm
                    transition-all duration-300
                    ${
                      isCompleted
                        ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/50'
                        : isActive
                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/50 scale-110'
                        : 'bg-gray-200 text-gray-500'
                    }
                  `}
                >
                  {isCompleted ? (
                    <FiCheck className="w-6 h-6" />
                  ) : (
                    stepNumber
                  )}
                </div>
                <span
                  className={`
                    mt-2 text-xs font-semibold transition-colors duration-300
                    ${isActive ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'}
                  `}
                >
                  {step}
                </span>
              </div>
              {!isLast && (
                <div
                  className={`
                    w-16 h-1 mx-2 transition-all duration-300
                    ${isCompleted ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 'bg-gray-200'}
                  `}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};


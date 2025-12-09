import { useState, useEffect } from 'react';
import { FiMapPin, FiMonitor, FiPlay, FiDollarSign, FiEye, FiTrendingUp, FiZap, FiTarget, FiGlobe, FiX, FiHelpCircle } from 'react-icons/fi';
import { Card } from '../../common/Card';
import { Input } from '../../common/Input';
import { Button } from '../../common/Button';
import { Tooltip } from '../../common/Tooltip';
import type { CalculatorInputs, CalculatorResult, City } from '../../../types';
import { calculateCost } from '../../../utils/calculator';

const cities: City[] = [
  { name: 'Tallinn', country: 'Estonia', availableScreens: 100 },
  { name: 'Riga', country: 'Latvia', availableScreens: 80 },
  { name: 'Vilnius', country: 'Lithuania', availableScreens: 75 },
  { name: 'Helsinki', country: 'Finland', availableScreens: 120 },
];

interface ConfigureCampaignStepProps {
  city: string;
  setCity: (city: string) => void;
  spots: number;
  setSpots: (spots: number) => void;
  screens: number;
  setScreens: (screens: number) => void;
  onBack: () => void;
  onSubmit: () => void;
  onClose?: () => void;
}

export const ConfigureCampaignStep = ({
  city,
  setCity,
  spots,
  setSpots,
  screens,
  setScreens,
  onBack,
  onSubmit,
  onClose,
}: ConfigureCampaignStepProps) => {
  const [customScreenInput, setCustomScreenInput] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [result, setResult] = useState<CalculatorResult>({
    totalCost: 0,
    estimatedViews: 0,
    estimatedImpressions: 0,
    duration: 0,
  });

  const selectedCity = cities.find(c => `${c.name}, ${c.country}` === city);
  const maxScreens = selectedCity?.availableScreens || 100;

  useEffect(() => {
    const inputs: CalculatorInputs = {
      startDate: null,
      endDate: null,
      city,
      spots,
      screens,
    };
    const calculated = calculateCost(inputs);
    setResult(calculated);
  }, [city, spots, screens]);

  const handleScreenSelect = (num: number) => {
    setScreens(num);
    setShowCustomInput(false);
    setCustomScreenInput('');
  };

  const handleCustomScreenSubmit = () => {
    const num = parseInt(customScreenInput);
    if (num >= 10 && num <= maxScreens) {
      setScreens(num);
      setShowCustomInput(false);
      setCustomScreenInput('');
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-3 bg-gray-100 hover:bg-gray-200 rounded-xl text-gray-600 hover:text-gray-900 transition-all duration-200"
          >
            <FiX className="w-6 h-6" />
          </button>
        )}
        
        <div className="mb-8 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">
            Configure Campaign
          </h2>
          <p className="text-gray-600 text-lg">Customize your campaign settings and see real-time pricing</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Configuration */}
          <div className="lg:col-span-2 space-y-6">
            {/* City Selection */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl mr-4 shadow-lg shadow-blue-500/30">
                    <FiMapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Select City</h3>
                    <p className="text-gray-500 text-sm">Choose your target location</p>
                  </div>
                </div>
                <Tooltip content="Select the city where your campaign will run. Each city has different screen availability.">
                  <FiHelpCircle className="w-5 h-5 text-gray-400 hover:text-blue-600 transition-colors" />
                </Tooltip>
              </div>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              >
                <option value="">Select city</option>
                {cities.map((c) => (
                  <option key={c.name} value={`${c.name}, ${c.country}`}>
                    {c.name}, {c.country} ({c.availableScreens} screens)
                  </option>
                ))}
              </select>
            </Card>

            {/* Number of Spots */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl mr-4 shadow-lg shadow-purple-500/30">
                    <FiPlay className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Number of Spots</h3>
                    <p className="text-gray-500 text-sm">Video duration per cycle</p>
                  </div>
                </div>
                <Tooltip content="Each spot is up to 15 seconds. Multiple spots allow longer video content.">
                  <FiHelpCircle className="w-5 h-5 text-gray-400 hover:text-purple-600 transition-colors" />
                </Tooltip>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSpots(Math.max(1, spots - 1))}
                  className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center text-gray-700 font-bold text-xl transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  −
                </button>
                <div className="flex-1">
                  <Input
                    type="number"
                    min="1"
                    value={spots}
                    onChange={(e) => setSpots(parseInt(e.target.value) || 1)}
                    className="text-center text-2xl font-bold border-2"
                  />
                </div>
                <button
                  onClick={() => setSpots(spots + 1)}
                  className="w-12 h-12 bg-gray-100 hover:bg-gray-200 rounded-xl flex items-center justify-center text-gray-700 font-bold text-xl transition-all duration-200 hover:scale-110 active:scale-95"
                >
                  +
                </button>
              </div>
              <p className="mt-4 text-sm text-gray-500">
                1 spot = up to 15 seconds • 2 spots = up to 30 seconds • 3 spots = up to 45 seconds
              </p>
            </Card>

            {/* Number of Screens */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="p-3 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl mr-4 shadow-lg shadow-teal-500/30">
                    <FiMonitor className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Number of Screens</h3>
                    <p className="text-gray-500 text-sm">Maximum available: {maxScreens}</p>
                  </div>
                </div>
                <Tooltip content="More screens mean wider reach. Select based on your budget and target audience size.">
                  <FiHelpCircle className="w-5 h-5 text-gray-400 hover:text-teal-600 transition-colors" />
                </Tooltip>
              </div>
              <div className="grid grid-cols-5 gap-3 mb-4">
                {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((num) => (
                  <button
                    key={num}
                    onClick={() => handleScreenSelect(num)}
                    disabled={num > maxScreens}
                    className={`
                      py-4 px-4 rounded-xl font-bold text-lg transition-all duration-200
                      ${screens === num
                        ? 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/50 scale-105'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                      }
                      ${num > maxScreens ? 'opacity-30 cursor-not-allowed' : ''}
                    `}
                  >
                    {num}
                  </button>
                ))}
              </div>
              {!showCustomInput ? (
                <button
                  onClick={() => setShowCustomInput(true)}
                  className="text-blue-600 hover:text-blue-700 text-sm font-semibold transition-colors"
                >
                  Enter custom number
                </button>
              ) : (
                <div className="flex gap-3">
                  <Input
                    type="number"
                    min="10"
                    max={maxScreens.toString()}
                    value={customScreenInput}
                    onChange={(e) => setCustomScreenInput(e.target.value)}
                    placeholder={`Enter number (10-${maxScreens})`}
                    className="flex-1 border-2"
                  />
                  <Button
                    onClick={handleCustomScreenSubmit}
                    variant="primary"
                  >
                    Apply
                  </Button>
                </div>
              )}
            </Card>
          </div>

          {/* Right Column - Live Preview & Summary */}
          <div className="space-y-6">
            {/* Live Pricing Card */}
            <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 hover:shadow-xl transition-all duration-300">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Live Pricing</h3>
                <div className="inline-flex items-center px-3 py-1 bg-green-100 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                  <span className="text-green-700 text-sm font-semibold">Real-time calculation</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-300 transition-all duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <FiDollarSign className="w-5 h-5 text-blue-600 mr-2" />
                      <span className="text-gray-700 font-medium">Total Cost</span>
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    €{result.totalCost.toFixed(2)}
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-gray-200 hover:border-purple-300 transition-all duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <FiEye className="w-5 h-5 text-purple-600 mr-2" />
                      <span className="text-gray-700 font-medium">Estimated Views</span>
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-gray-900">
                    {result.estimatedViews.toLocaleString()}
                  </p>
                </div>

                <div className="p-4 bg-white rounded-xl border border-gray-200 hover:border-teal-300 transition-all duration-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <FiTrendingUp className="w-5 h-5 text-teal-600 mr-2" />
                      <span className="text-gray-700 font-medium">Estimated Impressions</span>
                    </div>
                  </div>
                  <p className="text-3xl font-extrabold text-gray-900">
                    {result.estimatedImpressions.toLocaleString()}
                  </p>
                </div>
              </div>
            </Card>

            {/* Features Card */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Campaign Features</h3>
              <div className="space-y-3">
                <div className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <FiZap className="w-5 h-5 text-yellow-500 mr-3" />
                  <span className="text-gray-700 text-sm">Real-time analytics</span>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <FiTarget className="w-5 h-5 text-blue-500 mr-3" />
                  <span className="text-gray-700 text-sm">Targeted audience</span>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <FiGlobe className="w-5 h-5 text-green-500 mr-3" />
                  <span className="text-gray-700 text-sm">Multi-city support</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
          <Button
            onClick={onBack}
            variant="secondary"
            size="lg"
          >
            ← Back
          </Button>
          <Button
            onClick={onSubmit}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-blue-500/30 group"
          >
            Review & Submit
            <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

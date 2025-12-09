import { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FiCalendar, FiMapPin, FiPlay, FiMonitor, FiDollarSign, FiEye, FiTrendingUp } from 'react-icons/fi';
import { Card } from '../common/Card';
import { Input } from '../common/Input';
import type { CalculatorInputs, CalculatorResult, City } from '../../types';
import { calculateCost } from '../../utils/calculator';

const cities: City[] = [
  { name: 'Tallinn', country: 'Estonia', availableScreens: 100 },
  { name: 'Riga', country: 'Latvia', availableScreens: 80 },
  { name: 'Vilnius', country: 'Lithuania', availableScreens: 75 },
  { name: 'Helsinki', country: 'Finland', availableScreens: 120 },
];

export const AdCalculator = () => {
  const [inputs, setInputs] = useState<CalculatorInputs>({
    startDate: null,
    endDate: null,
    city: '',
    spots: 1,
    screens: 10,
  });

  const [result, setResult] = useState<CalculatorResult>({
    totalCost: 0,
    estimatedViews: 0,
    estimatedImpressions: 0,
    duration: 0,
  });

  const [customScreenInput, setCustomScreenInput] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  useEffect(() => {
    const calculated = calculateCost(inputs);
    setResult(calculated);
  }, [inputs]);

  const handleScreenSelect = (screens: number) => {
    setInputs({ ...inputs, screens });
    setShowCustomInput(false);
    setCustomScreenInput('');
  };

  const handleCustomScreenSubmit = () => {
    const screens = parseInt(customScreenInput);
    if (screens >= 10 && screens <= maxScreens) {
      setInputs({ ...inputs, screens });
      setShowCustomInput(false);
      setCustomScreenInput('');
    }
  };

  const selectedCity = cities.find(c => `${c.name}, ${c.country}` === inputs.city);
  const maxScreens = selectedCity?.availableScreens || 100;

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-10 -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-10 -ml-48 -mb-48"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              Quick Calculator
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Calculate Your Ad Cost
          </h2>
          <p className="text-xl text-gray-600">
            Get instant pricing for your campaign
          </p>
        </div>

        <Card className="mb-8 shadow-xl border-0 animate-scale-in" gradient>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              Ad Cost Calculator
            </h3>
            {result.duration > 0 && (
              <div className="px-4 py-2 bg-blue-50 rounded-lg">
                <span className="text-sm font-semibold text-blue-700">
                  {result.duration} {result.duration === 1 ? 'day' : 'days'}
                </span>
              </div>
            )}
          </div>

          {/* Campaign Dates */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-blue-100 rounded-lg mr-3">
                <FiCalendar className="w-5 h-5 text-blue-600" />
              </div>
              <h4 className="text-lg font-bold text-gray-900">Campaign Dates</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date
                </label>
                <DatePicker
                  selected={inputs.startDate}
                  onChange={(date) => setInputs({ ...inputs, startDate: date })}
                  dateFormat="MM/dd/yyyy"
                  placeholderText="mm/dd/yyyy"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  End Date
                </label>
                <DatePicker
                  selected={inputs.endDate}
                  onChange={(date) => setInputs({ ...inputs, endDate: date })}
                  dateFormat="MM/dd/yyyy"
                  placeholderText="mm/dd/yyyy"
                  minDate={inputs.startDate || undefined}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
              </div>
            </div>
          </div>

          {/* City */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-purple-100 rounded-lg mr-3">
                <FiMapPin className="w-5 h-5 text-purple-600" />
              </div>
              <h4 className="text-lg font-bold text-gray-900">City</h4>
            </div>
            <select
              value={inputs.city}
              onChange={(e) => setInputs({ ...inputs, city: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
            >
              <option value="">Select city</option>
              {cities.map((city) => (
                <option key={city.name} value={`${city.name}, ${city.country}`}>
                  {city.name}, {city.country} ({city.availableScreens} screens available)
                </option>
              ))}
            </select>
          </div>

          {/* Number of Spots */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-teal-100 rounded-lg mr-3">
                <FiPlay className="w-5 h-5 text-teal-600" />
              </div>
              <h4 className="text-lg font-bold text-gray-900">Number of Spots</h4>
            </div>
            <Input
              type="number"
              min="1"
              value={inputs.spots}
              onChange={(e) => setInputs({ ...inputs, spots: parseInt(e.target.value) || 1 })}
              className="border-2 rounded-xl"
            />
            <p className="mt-2 text-sm text-gray-500">
              1 spot = up to 15 seconds video. 2 spots = up to 30 seconds, 3 spots = up to 45 seconds, etc.
            </p>
          </div>

          {/* Number of Screens */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="p-2 bg-green-100 rounded-lg mr-3">
                <FiMonitor className="w-5 h-5 text-green-600" />
              </div>
              <h4 className="text-lg font-bold text-gray-900">Number of Screens</h4>
            </div>
            <div className="grid grid-cols-5 gap-3 mb-4">
              {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((num) => (
                <button
                  key={num}
                  onClick={() => handleScreenSelect(num)}
                  disabled={num > maxScreens}
                  className={`
                    py-3 px-4 rounded-xl font-semibold transition-all duration-200
                    ${inputs.screens === num
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/50 scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                    }
                    ${num > maxScreens ? 'opacity-50 cursor-not-allowed' : ''}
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
                  className="flex-1 border-2 rounded-xl"
                />
                <button
                  onClick={handleCustomScreenSubmit}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  Apply
                </button>
              </div>
            )}
            <p className="mt-2 text-sm text-gray-500">
              Minimum 10 screens. Maximum available: {maxScreens}
            </p>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t-2 border-gray-100">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl transform hover:scale-105 transition-transform duration-200">
              <div className="flex items-center mb-3">
                <div className="p-2 bg-blue-600 rounded-lg mr-3">
                  <FiDollarSign className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-semibold text-gray-700">Total Cost</span>
              </div>
              <p className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                €{result.totalCost.toFixed(2)}
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl transform hover:scale-105 transition-transform duration-200">
              <div className="flex items-center mb-3">
                <div className="p-2 bg-purple-600 rounded-lg mr-3">
                  <FiEye className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-semibold text-gray-700">Estimated Views</span>
              </div>
              <p className="text-3xl font-extrabold text-gray-900">
                {result.estimatedViews.toLocaleString()}
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl transform hover:scale-105 transition-transform duration-200">
              <div className="flex items-center mb-3">
                <div className="p-2 bg-teal-600 rounded-lg mr-3">
                  <FiTrendingUp className="w-5 h-5 text-white" />
                </div>
                <span className="text-sm font-semibold text-gray-700">Estimated Impressions</span>
              </div>
              <p className="text-3xl font-extrabold text-gray-900">
                {result.estimatedImpressions.toLocaleString()}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

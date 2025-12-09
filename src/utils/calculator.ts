import type { CalculatorInputs, CalculatorResult } from '../types';
import { differenceInDays } from 'date-fns';

const BASE_COST_PER_SCREEN_PER_DAY = 1.2; // €1.20 per screen per day
const VIEWS_PER_SCREEN_PER_DAY = 220; // Average views per screen per day
const IMPRESSIONS_MULTIPLIER = 3.14; // Multiplier for impressions calculation

export const calculateCost = (inputs: CalculatorInputs): CalculatorResult => {
  if (!inputs.startDate || !inputs.endDate || inputs.screens === 0) {
    return {
      totalCost: 0,
      estimatedViews: 0,
      estimatedImpressions: 0,
      duration: 0,
    };
  }

  const duration = differenceInDays(inputs.endDate, inputs.startDate) + 1;
  
  // Calculate total cost: screens × days × spots × base rate
  const totalCost = inputs.screens * duration * inputs.spots * BASE_COST_PER_SCREEN_PER_DAY;
  
  // Calculate estimated views: screens × views per screen per day × days
  const estimatedViews = Math.round(inputs.screens * VIEWS_PER_SCREEN_PER_DAY * duration);
  
  // Calculate estimated impressions: views × spots × multiplier
  const estimatedImpressions = Math.round(estimatedViews * inputs.spots * IMPRESSIONS_MULTIPLIER);

  return {
    totalCost: Math.round(totalCost * 100) / 100, // Round to 2 decimal places
    estimatedViews,
    estimatedImpressions,
    duration,
  };
};


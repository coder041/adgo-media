import type { Campaign } from '../../../types';
import { Card } from '../../common/Card';
import { Tooltip } from '../../common/Tooltip';
import { format } from 'date-fns';
import { FiCalendar, FiMapPin, FiMonitor, FiPlay, FiDollarSign } from 'react-icons/fi';

interface CampaignCardProps {
  campaign: Campaign;
}

export const CampaignCard = ({ campaign }: CampaignCardProps) => {
  const statusConfig = {
    active: {
      bg: 'bg-gradient-to-r from-green-500 to-emerald-600',
      text: 'text-white',
      badge: 'bg-green-100 text-green-800',
      tooltip: 'Campaign is currently running and displaying ads',
    },
    pending: {
      bg: 'bg-gradient-to-r from-yellow-500 to-orange-500',
      text: 'text-white',
      badge: 'bg-yellow-100 text-yellow-800',
      tooltip: 'Campaign is submitted and awaiting admin approval',
    },
    completed: {
      bg: 'bg-gradient-to-r from-gray-400 to-gray-500',
      text: 'text-white',
      badge: 'bg-gray-100 text-gray-800',
      tooltip: 'Campaign has completed its run',
    },
  };

  const config = statusConfig[campaign.status];

  return (
    <Card hover className="relative overflow-hidden group">
      {/* Status indicator bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 ${config.bg}`}></div>
      
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900 pr-2 group-hover:text-blue-600 transition-colors">
          {campaign.name}
        </h3>
        <div className="flex items-center space-x-2">
          <Tooltip content={config.tooltip} position="left">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${config.badge} whitespace-nowrap cursor-help`}>
              {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
            </span>
          </Tooltip>
        </div>
      </div>
      
      <div className="space-y-3 mb-6">
        <div className="flex items-center text-gray-600">
          <div className="p-1.5 bg-blue-100 rounded-lg mr-3">
            <FiCalendar className="w-4 h-4 text-blue-600" />
          </div>
          <span className="text-sm font-medium">
            {format(new Date(campaign.startDate), 'MMM dd, yyyy')} - {format(new Date(campaign.endDate), 'MMM dd, yyyy')}
          </span>
        </div>
        <div className="flex items-center text-gray-600">
          <div className="p-1.5 bg-purple-100 rounded-lg mr-3">
            <FiMapPin className="w-4 h-4 text-purple-600" />
          </div>
          <span className="text-sm font-medium">{campaign.city}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <div className="p-1.5 bg-teal-100 rounded-lg mr-3">
            <FiMonitor className="w-4 h-4 text-teal-600" />
          </div>
          <Tooltip content={`Your ad will be displayed on ${campaign.screens} taxi screens`} position="right">
            <span className="text-sm font-medium cursor-help">
              {campaign.screens} screens
            </span>
          </Tooltip>
        </div>
        <div className="flex items-center text-gray-600">
          <div className="p-1.5 bg-pink-100 rounded-lg mr-3">
            <FiPlay className="w-4 h-4 text-pink-600" />
          </div>
          <Tooltip content={`Each spot is up to 15 seconds. Total video duration: ${campaign.spots * 15} seconds`} position="right">
            <span className="text-sm font-medium cursor-help">
              {campaign.spots} {campaign.spots === 1 ? 'spot' : 'spots'}
            </span>
          </Tooltip>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center text-gray-600">
            <FiDollarSign className="w-4 h-4 mr-1" />
            <span className="text-sm font-medium">Total Cost</span>
          </div>
          <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
            €{campaign.totalCost.toFixed(2)}
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
          <Tooltip content="Estimated number of people who will view your ad" position="top">
            <span className="cursor-help">
              {campaign.estimatedViews.toLocaleString()} views
            </span>
          </Tooltip>
          <Tooltip content="Total number of times your ad will be displayed" position="top">
            <span className="cursor-help">
              {campaign.estimatedImpressions.toLocaleString()} impressions
            </span>
          </Tooltip>
        </div>
      </div>
    </Card>
  );
};

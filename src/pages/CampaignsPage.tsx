import { useState } from 'react';
import { useData } from '../contexts/DataContext';
import type { Campaign } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { CampaignCard } from '../components/Client/Campaigns/CampaignCard';
import { NewCampaign } from '../components/Client/Campaigns/NewCampaign';
import { Tooltip, TipCard } from '../components/common/Tooltip';
import { FiMonitor, FiPlus, FiInfo, FiTrendingUp, FiTarget } from 'react-icons/fi';

type FilterType = 'all' | 'active' | 'pending' | 'completed';

export default function CampaignsPage() {
  const { campaigns, addCampaign } = useData();
  const [filter, setFilter] = useState<FilterType>('all');
  const [showNewCampaign, setShowNewCampaign] = useState(false);
  const [showTips, setShowTips] = useState(campaigns.length === 0);

  const filteredCampaigns = campaigns.filter((campaign) => {
    if (filter === 'all') return true;
    return campaign.status === filter;
  });

  const handleCreateCampaign = (campaign: Campaign) => {
    addCampaign(campaign);
    setShowTips(false);
  };

  const activeCampaigns = campaigns.filter(c => c.status === 'active').length;
  const pendingCampaigns = campaigns.filter(c => c.status === 'pending').length;

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div className="mb-4 sm:mb-0">
          <div className="flex items-center space-x-2 mb-2">
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              My Campaigns
            </h1>
            <Tooltip content="Create and manage your advertising campaigns. Track performance, view analytics, and monitor campaign status.">
              <FiInfo className="w-5 h-5 text-gray-400 hover:text-blue-600 transition-colors cursor-help" />
            </Tooltip>
          </div>
          <p className="text-gray-600">Create and manage your advertising campaigns</p>
        </div>
        <Button onClick={() => setShowNewCampaign(true)} className="flex items-center space-x-2 group">
          <FiPlus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
          <span>New Campaign</span>
        </Button>
      </div>

      {/* Tips Section */}
      {showTips && campaigns.length === 0 && (
        <div className="mb-6 space-y-3">
          <TipCard
            title="Create Your First Campaign"
            description="Start by creating a new campaign. You'll need to upload media files first, then configure your campaign settings including dates, city, and screen selection."
            icon={<FiTrendingUp className="w-5 h-5" />}
            variant="info"
          />
        </div>
      )}

      {campaigns.length > 0 && (
        <div className="mb-6">
          <TipCard
            title="Campaign Status Guide"
            description={`You have ${activeCampaigns} active and ${pendingCampaigns} pending campaigns. Use filters to organize and track your campaigns.`}
            icon={<FiTarget className="w-5 h-5" />}
            variant="success"
          />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 mb-8">
        {(['all', 'active', 'pending', 'completed'] as FilterType[]).map((filterType) => {
          const count = filterType === 'all' 
            ? campaigns.length 
            : campaigns.filter(c => c.status === filterType).length;
          
          return (
            <div key={filterType} className="relative group">
              <button
                onClick={() => setFilter(filterType)}
                className={`
                  px-5 py-2.5 rounded-xl font-semibold transition-all duration-200
                  ${filter === filterType
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/50 scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                {filterType.charAt(0).toUpperCase() + filterType.slice(1)} ({count})
              </button>
              {filterType !== 'all' && (
                <Tooltip 
                  content={
                    filterType === 'active' 
                      ? 'Campaigns currently running and displaying ads'
                      : filterType === 'pending'
                      ? 'Campaigns submitted and awaiting approval'
                      : 'Campaigns that have completed their run'
                  }
                  position="bottom"
                >
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </Tooltip>
              )}
            </div>
          );
        })}
      </div>

      {filteredCampaigns.length === 0 ? (
        <Card className="text-center py-20 animate-scale-in" gradient>
          <div className="flex justify-center mb-6">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center shadow-lg">
              <FiMonitor className="w-16 h-16 text-blue-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">No Campaigns Found</h2>
          <p className="text-gray-600 mb-8 text-lg">Create your first campaign to start advertising</p>
          <Button onClick={() => setShowNewCampaign(true)} size="lg" className="group">
            <FiPlus className="inline-block mr-2 group-hover:rotate-90 transition-transform duration-300" />
            Create Campaign
          </Button>
        </Card>
      ) : (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              Showing {filteredCampaigns.length} {filteredCampaigns.length === 1 ? 'campaign' : 'campaigns'}
            </div>
            <button
              onClick={() => setShowTips(!showTips)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {showTips ? 'Hide Tips' : 'Show Tips'}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCampaigns.map((campaign, index) => (
              <div 
                key={campaign.id}
                className="animate-scale-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CampaignCard campaign={campaign} />
              </div>
            ))}
          </div>
        </div>
      )}

      {showNewCampaign && (
        <NewCampaign
          onClose={() => setShowNewCampaign(false)}
          onSubmit={handleCreateCampaign}
        />
      )}
    </div>
  );
}

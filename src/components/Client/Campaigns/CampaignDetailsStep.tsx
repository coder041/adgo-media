import { useState, useRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FiUpload, FiImage, FiX, FiCheck } from 'react-icons/fi';
import { Input } from '../../common/Input';
import { Button } from '../../common/Button';
import type { MediaFile } from '../../../types';

interface CampaignDetailsStepProps {
  campaignName: string;
  setCampaignName: (name: string) => void;
  selectedMedia: MediaFile[];
  setSelectedMedia: (media: MediaFile[]) => void;
  startDate: Date | null;
  setStartDate: (date: Date | null) => void;
  endDate: Date | null;
  setEndDate: (date: Date | null) => void;
  availableMedia: MediaFile[];
  onNext: () => void;
}

export const CampaignDetailsStep = ({
  campaignName,
  setCampaignName,
  selectedMedia,
  setSelectedMedia,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  availableMedia,
  onNext,
}: CampaignDetailsStepProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFiles, setUploadedFiles] = useState<MediaFile[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      // Validate file type
      if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
        alert(`File type not supported: ${file.name}. Please upload images or videos.`);
        return;
      }

      // Validate file size (max 50MB)
      const maxSize = 50 * 1024 * 1024; // 50MB
      if (file.size > maxSize) {
        alert(`File too large: ${file.name}. Maximum size is 50MB.`);
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const mediaFile: MediaFile = {
          id: `media-${Date.now()}-${Math.random()}`,
          name: file.name,
          type: file.type.startsWith('image/') ? 'image' : 'video',
          url: reader.result as string,
          size: file.size,
          uploadedAt: new Date().toISOString(),
        };
        setUploadedFiles([...uploadedFiles, mediaFile]);
        setSelectedMedia([...selectedMedia, mediaFile]);
      };
      reader.onerror = () => {
        alert(`Error reading file: ${file.name}`);
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSelectMedia = (media: MediaFile) => {
    if (selectedMedia.find(m => m.id === media.id)) {
      setSelectedMedia(selectedMedia.filter(m => m.id !== media.id));
    } else {
      setSelectedMedia([...selectedMedia, media]);
    }
  };

  const handleRemoveMedia = (id: string) => {
    setSelectedMedia(selectedMedia.filter(m => m.id !== id));
    setUploadedFiles(uploadedFiles.filter(m => m.id !== id));
  };

  const allMedia = [...availableMedia, ...uploadedFiles];
  const canProceed = campaignName && selectedMedia.length > 0 && startDate && endDate;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Step 1: Campaign Details</h3>
        
        <div className="space-y-6">
          <Input
            label="Campaign Name *"
            value={campaignName}
            onChange={(e) => setCampaignName(e.target.value)}
            placeholder="e.g., Summer Sale 2024"
            required
            className="border-2"
          />

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Media File *
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors duration-200">
              {allMedia.length === 0 ? (
                <div>
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                      <FiImage className="w-8 h-8 text-gray-400" />
                    </div>
                  </div>
                  <p className="text-gray-500 mb-4">No ready media files available</p>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    variant="primary"
                    className="group"
                  >
                    <FiUpload className="inline-block mr-2 group-hover:rotate-12 transition-transform" />
                    Upload Media
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {allMedia.map((media) => {
                      const isSelected = selectedMedia.find(m => m.id === media.id);
                      return (
                        <div
                          key={media.id}
                          onClick={() => handleSelectMedia(media)}
                          className={`
                            relative aspect-video rounded-lg overflow-hidden cursor-pointer
                            border-2 transition-all duration-200
                            ${isSelected 
                              ? 'border-blue-600 ring-4 ring-blue-200 scale-105' 
                              : 'border-gray-200 hover:border-gray-300'
                            }
                          `}
                        >
                          {media.type === 'image' ? (
                            <img src={media.url} alt={media.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                              <FiImage className="w-12 h-12 text-purple-500" />
                            </div>
                          )}
                          {isSelected && (
                            <div className="absolute top-2 right-2 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                              <FiCheck className="w-4 h-4 text-white" />
                            </div>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveMedia(media.id);
                            }}
                            className="absolute top-2 left-2 p-1 bg-red-500 text-white rounded-full opacity-0 hover:opacity-100 transition-opacity"
                          >
                            <FiX className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <Button
                    onClick={() => fileInputRef.current?.click()}
                    variant="outline"
                    className="group"
                  >
                    <FiUpload className="inline-block mr-2 group-hover:rotate-12 transition-transform" />
                    Upload More Media
                  </Button>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Start Date *
              </label>
              <DatePicker
                selected={startDate}
                onChange={(date) => setStartDate(date)}
                dateFormat="MM/dd/yyyy"
                placeholderText="mm/dd/yyyy"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                End Date *
              </label>
              <DatePicker
                selected={endDate}
                onChange={(date) => setEndDate(date)}
                dateFormat="MM/dd/yyyy"
                placeholderText="mm/dd/yyyy"
                minDate={startDate || undefined}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-gray-200">
        <Button
          onClick={onNext}
          disabled={!canProceed}
          size="lg"
          className="group"
        >
          Next: Configure Campaign
          <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
        </Button>
      </div>
    </div>
  );
};


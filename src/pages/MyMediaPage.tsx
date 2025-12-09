import { useRef, useState } from 'react';
import { useData } from '../contexts/DataContext';
import type { MediaFile } from '../types';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { MediaList } from '../components/Client/Media/MediaList';
import { Tooltip, TipCard } from '../components/common/Tooltip';
import { FiUpload, FiImage, FiInfo, FiCheckCircle } from 'react-icons/fi';

export default function MyMediaPage() {
  const { media, addMedia, deleteMedia } = useData();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showTips, setShowTips] = useState(media.length === 0);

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
        addMedia(mediaFile);
      };
      reader.onerror = () => {
        alert(`Error reading file: ${file.name}`);
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div className="mb-4 sm:mb-0">
          <div className="flex items-center space-x-2 mb-2">
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
              My Media
            </h1>
            <Tooltip content="Upload images and videos for your advertising campaigns. Supported formats: JPG, PNG, MP4, MOV. Max file size: 50MB.">
              <FiInfo className="w-5 h-5 text-gray-400 hover:text-blue-600 transition-colors cursor-help" />
            </Tooltip>
          </div>
          <p className="text-gray-600">Upload and manage your advertising media files</p>
        </div>
        <Button onClick={handleUploadClick} className="flex items-center space-x-2 group">
          <FiUpload className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span>Upload Media</span>
        </Button>
      </div>

      {/* Tips Section */}
      {showTips && media.length === 0 && (
        <div className="mb-6 space-y-3">
          <TipCard
            title="Getting Started"
            description="Upload your first media file to create campaigns. Supported formats include images (JPG, PNG) and videos (MP4, MOV)."
            icon={<FiInfo className="w-5 h-5" />}
            variant="info"
          />
        </div>
      )}

      {media.length > 0 && (
        <div className="mb-6">
          <TipCard
            title="Media Management Tips"
            description="Click on media files to select them for campaigns. Delete unused files to keep your library organized."
            icon={<FiCheckCircle className="w-5 h-5" />}
            variant="success"
          />
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        onChange={handleFileUpload}
        className="hidden"
      />

      {media.length === 0 ? (
        <Card className="text-center py-20 animate-scale-in" gradient>
          <div className="flex justify-center mb-6">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center shadow-lg">
              <FiImage className="w-16 h-16 text-blue-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">No Media Files Yet</h2>
          <p className="text-gray-600 mb-8 text-lg">Upload your first video or image to get started</p>
          <Button onClick={handleUploadClick} size="lg" className="group">
            <FiUpload className="inline-block mr-2 group-hover:rotate-12 transition-transform" />
            Upload Media
          </Button>
        </Card>
      ) : (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {media.length} {media.length === 1 ? 'file' : 'files'} uploaded
            </div>
            <button
              onClick={() => setShowTips(!showTips)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {showTips ? 'Hide Tips' : 'Show Tips'}
            </button>
          </div>
          <MediaList media={media} onDelete={deleteMedia} />
        </div>
      )}
    </div>
  );
}

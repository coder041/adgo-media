import type { MediaFile } from '../../../types';
import { FiTrash2, FiVideo, FiImage as FiImageIcon } from 'react-icons/fi';
import { Card } from '../../common/Card';
import { Tooltip } from '../../common/Tooltip';

interface MediaListProps {
  media: MediaFile[];
  onDelete: (id: string) => void;
}

export const MediaList = ({ media, onDelete }: MediaListProps) => {
  if (media.length === 0) {
    return null;
  }

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {media.map((file, index) => (
        <Card 
          key={file.id} 
          hover
          className="relative group overflow-hidden animate-scale-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mb-4 flex items-center justify-center overflow-hidden relative group-hover:scale-105 transition-transform duration-300">
            {file.type === 'image' ? (
              <>
                <img 
                  src={file.url} 
                  alt={file.name} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
                <div className="absolute top-2 right-2 p-2 bg-white/90 rounded-lg backdrop-blur-sm">
                  <FiImageIcon className="w-4 h-4 text-blue-600" />
                </div>
              </>
            ) : (
              <>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg">
                    <FiVideo className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-sm font-semibold text-gray-700">Video File</p>
                </div>
                <div className="absolute top-2 right-2 p-2 bg-white/90 rounded-lg backdrop-blur-sm">
                  <FiVideo className="w-4 h-4 text-purple-600" />
                </div>
              </>
            )}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0 pr-2">
              <Tooltip content={file.name} position="top">
                <p className="text-sm font-semibold text-gray-900 truncate cursor-help">{file.name}</p>
              </Tooltip>
              <p className="text-xs text-gray-500">
                {formatFileSize(file.size)}
              </p>
            </div>
            <Tooltip content="Delete this media file" position="top">
              <button
                onClick={() => {
                  if (window.confirm(`Are you sure you want to delete "${file.name}"?`)) {
                    onDelete(file.id);
                  }
                }}
                className="ml-2 p-2.5 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 hover:scale-110 group/delete"
                aria-label="Delete media file"
              >
                <FiTrash2 className="w-5 h-5 group-hover/delete:rotate-12 transition-transform" />
              </button>
            </Tooltip>
          </div>
        </Card>
      ))}
    </div>
  );
};

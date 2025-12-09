import { useState, type ReactNode } from 'react';
import { FiInfo, FiHelpCircle } from 'react-icons/fi';

interface TooltipProps {
  content: string | ReactNode;
  children?: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  variant?: 'info' | 'help';
  className?: string;
}

export const Tooltip = ({ 
  content, 
  children, 
  position = 'top', 
  variant = 'info',
  className = '' 
}: TooltipProps) => {
  const [isVisible, setIsVisible] = useState(false);

  const positions = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2',
  };

  const arrowPositions = {
    top: 'top-full left-1/2 transform -translate-x-1/2 border-t-gray-800',
    bottom: 'bottom-full left-1/2 transform -translate-x-1/2 border-b-gray-800',
    left: 'left-full top-1/2 transform -translate-y-1/2 border-l-gray-800',
    right: 'right-full top-1/2 transform -translate-y-1/2 border-r-gray-800',
  };

  const Icon = variant === 'info' ? FiInfo : FiHelpCircle;

  return (
    <div 
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children || (
        <button
          type="button"
          className="inline-flex items-center justify-center w-5 h-5 text-gray-400 hover:text-blue-600 transition-colors"
          aria-label="Information"
        >
          <Icon className="w-4 h-4" />
        </button>
      )}
      {isVisible && (
        <div
          className={`
            absolute z-50 px-3 py-2 text-sm text-white bg-gray-800 rounded-lg shadow-xl
            ${positions[position]}
            animate-fade-in
            whitespace-nowrap
            pointer-events-none
          `}
        >
          {typeof content === 'string' ? content : content}
          <div
            className={`
              absolute w-0 h-0 border-4 border-transparent
              ${arrowPositions[position]}
            `}
          />
        </div>
      )}
    </div>
  );
};

interface TipCardProps {
  title: string;
  description: string;
  icon?: ReactNode;
  variant?: 'info' | 'success' | 'warning';
}

export const TipCard = ({ title, description, icon, variant = 'info' }: TipCardProps) => {
  const variants = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-green-50 border-green-200 text-green-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  };

  return (
    <div className={`p-4 rounded-xl border-2 ${variants[variant]} animate-fade-in`}>
      <div className="flex items-start space-x-3">
        {icon && <div className="flex-shrink-0 mt-0.5">{icon}</div>}
        <div className="flex-1">
          <h4 className="font-semibold mb-1">{title}</h4>
          <p className="text-sm opacity-90">{description}</p>
        </div>
      </div>
    </div>
  );
};


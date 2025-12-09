import type { ReactNode, CSSProperties } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg' | 'none';
  hover?: boolean;
  gradient?: boolean;
  style?: CSSProperties;
}

export const Card = ({ 
  children, 
  className = '', 
  padding = 'md',
  hover = false,
  gradient = false,
  style,
}: CardProps) => {
  const paddings = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    none: '',
  };

  const hoverStyles = hover 
    ? 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer' 
    : '';

  const gradientStyles = gradient
    ? className.includes('bg-gray') 
      ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/50'
      : 'bg-gradient-to-br from-white to-gray-50'
    : className.includes('bg-gray') 
      ? 'bg-gray-800/50'
      : 'bg-white';

  return (
    <div 
      className={`
        ${gradientStyles}
        rounded-2xl shadow-md border border-gray-100
        ${paddings[padding]} 
        ${hoverStyles}
        ${className}
      `}
      style={style}
    >
      {children}
    </div>
  );
};

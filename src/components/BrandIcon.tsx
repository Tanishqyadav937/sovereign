import React from 'react';

interface BrandIconProps {
  size?: number;
  className?: string;
}

export const BrandIcon: React.FC<BrandIconProps> = ({ size = 28, className }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 500 500" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      <defs>
        {/* Left mesh connections tint */}
        <linearGradient id="left-link" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF0F3" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#F9E8EC" stopOpacity="0.85" />
        </linearGradient>
        {/* Right mesh connections tint */}
        <linearGradient id="right-link" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EBF0F6" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0.9" />
        </linearGradient>
        {/* Clip path for half-yellow half-orange center nodes */}
        <clipPath id="left-half-clip">
          <rect x="0" y="0" width="250" height="500" />
        </clipPath>
        <clipPath id="right-half-clip">
          <rect x="250" y="0" width="250" height="500" />
        </clipPath>
      </defs>

      {/* --- CONNECTING LATTICE EDGES --- */}
      
      {/* Left Mesh Edges */}
      <line x1="150" y1="50" x2="50" y2="150" stroke="url(#left-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="150" y1="50" x2="250" y2="150" stroke="url(#left-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="50" y1="150" x2="50" y2="350" stroke="url(#left-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="50" y1="150" x2="250" y2="350" stroke="url(#left-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="50" y1="350" x2="150" y2="450" stroke="url(#left-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="50" y1="350" x2="250" y2="150" stroke="url(#left-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="150" y1="450" x2="250" y2="350" stroke="url(#left-link)" strokeWidth="24" strokeLinecap="round" />

      {/* Right Mesh Edges */}
      <line x1="350" y1="50" x2="250" y2="150" stroke="url(#right-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="350" y1="50" x2="450" y2="150" stroke="url(#right-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="450" y1="150" x2="450" y2="350" stroke="url(#right-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="450" y1="150" x2="250" y2="350" stroke="url(#right-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="450" y1="350" x2="350" y2="450" stroke="url(#right-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="450" y1="350" x2="250" y2="150" stroke="url(#right-link)" strokeWidth="24" strokeLinecap="round" />
      <line x1="350" y1="450" x2="250" y2="350" stroke="url(#right-link)" strokeWidth="24" strokeLinecap="round" />

      {/* --- CIRCULAR NODES --- */}

      {/* Yellow Nodes (Left Side) */}
      <circle cx="150" cy="50" r="44" fill="#FBCD4B" />
      <circle cx="50" cy="150" r="44" fill="#FBCD4B" />
      <circle cx="50" cy="350" r="44" fill="#FBCD4B" />
      <circle cx="150" cy="450" r="44" fill="#FBCD4B" />

      {/* Orange Nodes (Right Side) */}
      <circle cx="350" cy="50" r="44" fill="#FF9F43" />
      <circle cx="450" cy="150" r="44" fill="#FF9F43" />
      <circle cx="450" cy="350" r="44" fill="#FF9F43" />
      <circle cx="350" cy="450" r="44" fill="#FF9F43" />

      {/* Center Top Split Node (250, 150) */}
      <g clipPath="url(#left-half-clip)">
        <circle cx="250" cy="150" r="44" fill="#FBCD4B" />
      </g>
      <g clipPath="url(#right-half-clip)">
        <circle cx="250" cy="150" r="44" fill="#FF9F43" />
      </g>

      {/* Center Bottom Split Node (250, 350) */}
      <g clipPath="url(#left-half-clip)">
        <circle cx="250" cy="350" r="44" fill="#FBCD4B" />
      </g>
      <g clipPath="url(#right-half-clip)">
        <circle cx="250" cy="350" r="44" fill="#FF9F43" />
      </g>
    </svg>
  );
};

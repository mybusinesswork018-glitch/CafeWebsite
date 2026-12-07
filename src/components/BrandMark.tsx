import React from 'react';

interface BrandMarkProps {
  className?: string;
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  showWordmark = true,
  size = 'md',
}) => {
  const iconDimensions =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-20 h-20' : 'w-11 h-11';

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      <svg
        viewBox="0 0 120 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wingOrange" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F07B3F" />
            <stop offset="55%" stopColor="#D95D24" />
            <stop offset="100%" stopColor="#A63F12" />
          </linearGradient>
          <linearGradient id="wingGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C8A45D" />
            <stop offset="50%" stopColor="#E6C987" />
            <stop offset="100%" stopColor="#B88E3F" />
          </linearGradient>
        </defs>

        {/* Left outstretched layered wing */}
        <path
          d="M57 46C42 36 25 22 6 12C15 24 26 33 41 42C24 35 13 30 4 27C14 36 27 43 44 48C28 45 18 44 9 44C21 50 35 54 53 54L57 46Z"
          fill="url(#wingOrange)"
        />
        {/* Right outstretched layered wing */}
        <path
          d="M63 46C78 36 95 22 114 12C105 24 94 33 79 42C96 35 107 30 116 27C106 36 93 43 76 48C92 45 102 44 111 44C99 50 85 54 67 54L63 46Z"
          fill="url(#wingOrange)"
        />

        {/* Central bird silhouette & soaring crest */}
        <path
          d="M60 18C56.5 24 54.5 32 54.5 41C54.5 52 57 62 60 72C63 62 65.5 52 65.5 41C65.5 32 63.5 24 60 18Z"
          fill="#0B0B0C"
          stroke="url(#wingGold)"
          strokeWidth="1.6"
        />
        {/* Bird head & beak profile */}
        <path
          d="M60 12C57.2 12 55.2 14.3 55.5 17C55.7 19.2 57.6 21 60 21C62.4 21 64.3 19.2 64.5 17C64.7 15.2 67 14 69 13.5C66.5 12.6 63.2 12 60 12Z"
          fill="url(#wingGold)"
        />
        {/* Subtle gold crown arc */}
        <path
          d="M36 66C44 72 52 75 60 75C68 75 76 72 84 66"
          stroke="url(#wingGold)"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
      </svg>

      {showWordmark && (
        <span className="font-serif font-semibold tracking-wide text-[#F5EFE6] whitespace-nowrap shrink-0 text-lg sm:text-xl leading-none">
          Black Bird&apos;s <span className="text-[#D95D24]">Cafe</span>
        </span>
      )}
    </div>
  );
};

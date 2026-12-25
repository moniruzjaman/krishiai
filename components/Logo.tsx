import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  textColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'info';
  style?: React.CSSProperties;
}

/** Official কৃষি প্রজ্ঞা identity mark. The source artwork is kept as one shared asset. */
export const Logo: React.FC<LogoProps> = ({
  className = '',
  showText = false,
  textColor = 'text-white',
  size = 'md',
  variant = 'default',
  style,
}) => {
  const sizeMap = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  return (
    <div
      className={`flex items-center gap-3 ${className}`}
      style={style}
      data-brand-variant={variant}
    >
      <img
        src="/brand-logo.svg"
        alt="কৃষি প্রজ্ঞা"
        className={`${sizeMap[size]} shrink-0 rounded-full object-contain drop-shadow-md`}
        width={128}
        height={128}
      />
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`text-xl font-black tracking-tight ${textColor}`}>
            কৃষি প্রজ্ঞা
          </span>
          <span className={`text-[9px] font-bold tracking-wide opacity-75 ${textColor}`}>
            শিখি, শিখাই, এগিয়ে যাই।
          </span>
        </div>
      )}
    </div>
  );
};

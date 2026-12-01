import React from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageToggleProps {
  compact?: boolean;
  variant?: 'embedded' | 'standalone';
  className?: string;
  showIcon?: boolean;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  compact = false,
  variant = 'embedded',
  className = '',
  showIcon = false,
}) => {
  const { language, setLanguage } = useLanguage();
  const isStandalone = variant === 'standalone';

  const containerClasses = isStandalone
    ? 'rounded-full bg-[#2a0715]/85 hover:bg-[#2a0715]/95 backdrop-blur-2xl border border-white/20 shadow-2xl shadow-black/50 p-1.5'
    : 'rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/20 shadow-md p-1';

  const buttonSizeClasses = isStandalone
    ? 'h-9 px-3.5 text-xs'
    : compact
      ? 'px-2.5 py-0.5 text-[11px]'
      : 'px-3 py-1 text-xs';

  return (
    <div
      role="group"
      aria-label="Sélection de langue / Language selector"
      className={`inline-flex items-center isolate transition-colors duration-300 select-none ${containerClasses} ${className}`}
    >
      {showIcon && (
        <span className="pl-2 pr-1 text-roseDust-300">
          <Globe size={compact ? 13 : 15} />
        </span>
      )}

      <div className="relative grid grid-cols-2 items-center">
        {/* Sliding Active Pill (independent per instance, no shared layoutId conflicts) */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ x: language === 'fr' ? '0%' : '100%' }}
          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-full bg-white shadow-sm z-0"
        />

        {/* FR Button */}
        <button
          type="button"
          onClick={() => setLanguage('fr')}
          aria-pressed={language === 'fr'}
          className={`relative z-10 rounded-full transition-colors duration-200 flex items-center justify-center cursor-pointer ${buttonSizeClasses} ${
            language === 'fr'
              ? 'text-[#4d0f28] font-black'
              : 'text-roseDust-100/90 hover:text-white font-bold'
          }`}
        >
          <span>FR</span>
        </button>

        {/* EN Button */}
        <button
          type="button"
          onClick={() => setLanguage('en')}
          aria-pressed={language === 'en'}
          className={`relative z-10 rounded-full transition-colors duration-200 flex items-center justify-center cursor-pointer ${buttonSizeClasses} ${
            language === 'en'
              ? 'text-[#4d0f28] font-black'
              : 'text-roseDust-100/90 hover:text-white font-bold'
          }`}
        >
          <span>EN</span>
        </button>
      </div>
    </div>
  );
};

export default LanguageToggle;

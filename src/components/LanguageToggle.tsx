import React from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import JellyRadio from './JellyRadio';

interface LanguageToggleProps {
  compact?: boolean;
  variant?: 'embedded' | 'standalone';
  className?: string;
  showIcon?: boolean;
}

const LANGUAGE_ITEMS = [
  { value: 'fr', label: 'FR' },
  { value: 'en', label: 'EN' },
];

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  compact = false,
  variant = 'embedded',
  className = '',
  showIcon = false,
}) => {
  const { language, setLanguage } = useLanguage();

  if (variant === 'standalone') {
    return (
      <div
        className={`p-1.5 rounded-full bg-[#2a0715]/85 hover:bg-[#2a0715]/95 backdrop-blur-2xl border border-white/20 shadow-2xl shadow-black/50 transition-all duration-300 inline-flex items-center justify-center select-none ${className}`}
      >
        <JellyRadio
          items={LANGUAGE_ITEMS}
          value={language}
          onChange={(val) => setLanguage(val as 'fr' | 'en')}
          chipColor="rgba(255, 255, 255, 0.12)"
          activeColor="#ffffff"
          textColor="#fde2ec"
          activeTextColor="#661435"
          size="md"
          gap={6}
          radius={20}
          swell={0.16}
          barge={4}
          shrink={0.04}
          jelly={0.8}
          bounce={0.22}
          stiffness={520}
          ariaLabel="Sélection de langue / Language selector"
        />
      </div>
    );
  }

  const buttonSizeClasses = compact
    ? 'px-2.5 py-0.5 text-[11px]'
    : 'px-3 py-1 text-xs';

  return (
    <div
      role="group"
      aria-label="Sélection de langue / Language selector"
      className={`inline-flex items-center isolate rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/20 shadow-md p-1 transition-colors duration-300 select-none ${className}`}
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

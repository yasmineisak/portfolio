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

const LANGUAGES = [
  { value: 'fr' as const, label: 'FR' },
  { value: 'en' as const, label: 'EN' },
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
        role="radiogroup"
        aria-label="Sélection de langue / Language selector"
        className={`h-[36px] p-[3px] rounded-[20px] bg-white/[0.12] border border-white/20 shadow-[0_2px_8px_rgba(0,0,0,0.08)] inline-flex items-center gap-1 select-none shrink-0 ${className}`}
      >
        {LANGUAGES.map((item) => {
          const isActive = language === item.value;
          return (
            <motion.button
              key={item.value}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => setLanguage(item.value)}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 520, damping: 28 }}
              className={`h-[28px] px-3 rounded-[16px] text-[12px] font-semibold leading-none inline-flex items-center justify-center cursor-pointer transition-colors duration-200 ${
                isActive
                  ? 'bg-white text-[#661435] shadow-sm font-bold'
                  : 'bg-transparent hover:bg-white/[0.14] text-[#fde2ec]'
              }`}
            >
              {item.label}
            </motion.button>
          );
        })}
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

        {LANGUAGES.map((item) => {
          const isActive = language === item.value;
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => setLanguage(item.value)}
              aria-pressed={isActive}
              className={`relative z-10 rounded-full transition-colors duration-200 flex items-center justify-center cursor-pointer ${buttonSizeClasses} ${
                isActive
                  ? 'text-[#4d0f28] font-black'
                  : 'text-roseDust-100/90 hover:text-white font-bold'
              }`}
            >
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LanguageToggle;

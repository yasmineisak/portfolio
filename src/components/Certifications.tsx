import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface CertificateItem {
  title: string;
  issuer: string;
  platform: string;
  track: string;
  year: string;
  badge: string;
  image?: string;
  url?: string;
}

function CertificateFallback({
  cert,
  compact = false,
}: {
  cert: CertificateItem;
  compact?: boolean;
}) {
  return (
    <div
      className={`w-full aspect-[1584/1224] bg-gradient-to-br from-[#fdfbf7] via-[#f8f4ee] to-[#f1ebe2] text-slate-900 flex flex-col justify-between relative overflow-hidden select-none ${
        compact ? 'p-2' : 'p-6 sm:p-10'
      }`}
    >
      {/* Subtle geometric border */}
      <div
        className={`absolute inset-0 border-maroon-900/20 pointer-events-none ${
          compact ? 'm-1 border' : 'm-3 sm:m-4 border-2'
        }`}
      />
      <div
        className={`w-full bg-maroon-900 text-roseDust-100 flex items-center justify-between ${
          compact ? 'px-1.5 py-0.5 text-[5px]' : 'px-4 py-2 text-xs'
        } font-bold tracking-widest uppercase`}
      >
        <span className="truncate">{cert.issuer}</span>
        {!compact && <span className="text-roseDust-300">{cert.badge}</span>}
      </div>

      <div className="text-center px-2 my-auto">
        {!compact && (
          <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-1.5">
            Certificate of Achievement
          </p>
        )}
        {!compact && (
          <p className="text-base sm:text-lg font-bold text-maroon-900 mb-2">
            Yasmine Isakrouhen
          </p>
        )}
        <p
          className={`font-serif font-bold text-slate-900 leading-snug ${
            compact ? 'text-[7px] line-clamp-2' : 'text-lg sm:text-2xl max-w-md mx-auto'
          }`}
        >
          {cert.title}
        </p>
        {!compact && (
          <p className="text-xs text-slate-600 mt-3">
            {cert.platform} • {cert.year}
          </p>
        )}
      </div>

      <div
        className={`flex items-center justify-between border-t border-slate-300/80 ${
          compact ? 'pt-1 text-[4px]' : 'pt-3 text-[11px]'
        } text-slate-500`}
      >
        <span className="truncate">{cert.track}</span>
        <span className="inline-flex items-center gap-1 text-maroon-800 font-semibold">
          <ShieldCheck size={compact ? 6 : 14} />
          {!compact && 'Verified'}
        </span>
      </div>
    </div>
  );
}

export default function Certifications() {
  const { t } = useLanguage();
  const items = t.certifications.items;
  const [activeIndex, setActiveIndex] = useState(0);

  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const activeCert = items[safeIndex];
  const total = items.length;

  const formatIndex = (idx: number) => String(idx + 1).padStart(2, '0');

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <motion.div
      id="certifications"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="mt-20 scroll-mt-28 outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 backdrop-blur-md border border-white text-maroon-800 text-xs font-bold tracking-wider uppercase mb-3 shadow-xs">
            <Award size={13} className="text-maroon-600" />
            <span>{t.certifications.badge}</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white flex items-center gap-4 tracking-tight">
            <div className="p-3 bg-white/90 backdrop-blur-xl rounded-2xl border border-white shadow-md flex items-center justify-center">
              <Award className="text-maroon-700" size={32} />
            </div>
            <span>{t.certifications.title}</span>
          </h2>
        </div>
        <span className="text-xs uppercase tracking-widest text-roseDust-200 font-semibold px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 w-fit">
          {t.certifications.countBadge}
        </span>
      </div>

      {/* Main Showcase: Certificate Stage + Metadata Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Dotted-grid Certificate Stage */}
        <div
          className="lg:col-span-7 relative rounded-2xl border border-roseDust-300/20 bg-[#14040b]/95 overflow-hidden flex items-center justify-center p-5 sm:p-8 min-h-[290px] sm:min-h-[390px] shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(232, 180, 192, 0.14) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={safeIndex}
              initial={{ opacity: 0, scale: 0.97, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="w-full max-w-[540px] rounded-sm overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.75)] ring-1 ring-white/20 bg-white"
            >
              {activeCert.image ? (
                <img
                  src={`${import.meta.env.BASE_URL}${activeCert.image}`}
                  alt={`${activeCert.title} — ${activeCert.issuer}`}
                  className="w-full h-auto block object-contain"
                />
              ) : (
                <CertificateFallback cert={activeCert} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right: Metadata & Navigation Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-roseDust-300/20 bg-[#1a060f]/95 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
          <div>
            {/* Counter */}
            <div className="font-mono text-xs tracking-widest text-roseDust-300/60 mb-4">
              <span className="text-roseDust-200 font-semibold">
                {formatIndex(safeIndex)}
              </span>{' '}
              / {formatIndex(total - 1)}
            </div>

            {/* Editorial Title */}
            <AnimatePresence mode="wait">
              <motion.h3
                key={`title-${safeIndex}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="font-serif text-2xl sm:text-[28px] font-semibold text-white leading-tight mb-7"
              >
                {activeCert.title}
              </motion.h3>
            </AnimatePresence>

            {/* Structured Metadata Rows */}
            <div className="divide-y divide-white/10 border-t border-b border-white/10 text-sm">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-roseDust-300/60">
                  {t.certifications.issuerLabel}
                </span>
                <span className="font-semibold text-white text-right">
                  {activeCert.issuer}
                </span>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-roseDust-300/60">
                  {t.certifications.platformLabel}
                </span>
                <span className="font-semibold text-white text-right">
                  {activeCert.platform}
                </span>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-roseDust-300/60">
                  {t.certifications.trackLabel}
                </span>
                <span className="font-semibold text-roseDust-200 text-right">
                  {activeCert.track}
                </span>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-roseDust-300/60">
                  {t.certifications.dateLabel}
                </span>
                <span className="font-semibold text-white text-right">
                  {activeCert.year}
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Action Row: Pill CTA + Circular Prev/Next Buttons */}
          <div className="mt-8 flex items-center justify-between gap-4">
            {activeCert.url ? (
              <a
                href={activeCert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white hover:bg-roseDust-100 text-maroon-900 font-semibold text-sm shadow-lg transition-all active:scale-95"
              >
                <span>{t.certifications.verifyLink}</span>
                <ExternalLink size={15} />
              </a>
            ) : (
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 border border-white/15 text-roseDust-200 text-sm font-semibold">
                <CheckCircle2 size={15} className="text-emerald-400" />
                <span>{t.certifications.verifiedBadge}</span>
              </div>
            )}

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t.certifications.prevLabel}
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-all active:scale-95"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t.certifications.nextLabel}
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-all active:scale-95"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Thumbnail Strip */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
        {items.map((cert, idx) => {
          const isActive = idx === safeIndex;
          return (
            <button
              key={`${cert.title}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group text-left rounded-xl p-2.5 border transition-all duration-200 flex flex-col ${
                isActive
                  ? 'bg-[#2a0b19] border-roseDust-300/80 ring-1 ring-roseDust-300/40 shadow-[0_0_24px_rgba(232,180,192,0.2)]'
                  : 'bg-[#14040b]/80 border-white/10 hover:border-roseDust-300/40 hover:bg-[#1f0812]'
              }`}
            >
              <div className="w-full aspect-[1584/1224] rounded-md overflow-hidden bg-white/5 border border-white/10 mb-2.5">
                {cert.image ? (
                  <img
                    src={`${import.meta.env.BASE_URL}${cert.image}`}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <CertificateFallback cert={cert} compact />
                )}
              </div>

              <div className="flex items-start gap-1.5 min-w-0">
                <span
                  className={`font-mono text-[10px] leading-snug shrink-0 ${
                    isActive ? 'text-roseDust-300 font-bold' : 'text-roseDust-300/50'
                  }`}
                >
                  {formatIndex(idx)}
                </span>
                <span
                  className={`text-[11px] leading-snug line-clamp-2 ${
                    isActive ? 'text-white font-semibold' : 'text-slate-300 group-hover:text-white'
                  }`}
                >
                  {cert.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}

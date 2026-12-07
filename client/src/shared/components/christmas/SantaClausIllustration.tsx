import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Gift } from 'lucide-react';

const SANTA_QUOTES = [
  'Ho Ho Ho! Ready to tune some sleighs?',
  'Checking the nice list... & oil levels!',
  'May your engines purr like a reindeer!',
  'Turbocharged North Pole service!',
];

/**
 * Interactive vector Santa Claus illustration for the Login screen.
 * Clicking Santa triggers a playful wave/bounce and cycles holiday garage quotes.
 */
export const SantaClausIllustration: React.FC<{
  className?: string;
  interactive?: boolean;
}> = ({ className = '', interactive = true }) => {
  const prefersReducedMotion = useReducedMotion();
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);

  const handleSantaClick = () => {
    if (!interactive) return;
    setQuoteIndex((prev) => (prev + 1) % SANTA_QUOTES.length);
    setShowBubble(true);
  };

  return (
    <div className={`relative inline-flex flex-col items-center select-none ${className}`}>
      <AnimatePresence>
        {interactive && showBubble && (
          <motion.div
            key={quoteIndex}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-1.5 px-3 py-1 rounded-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-white/15 shadow-lg text-[11px] font-mono font-bold text-slate-800 dark:text-slate-100 whitespace-nowrap"
          >
            {SANTA_QUOTES[quoteIndex]}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={handleSantaClick}
        whileHover={interactive && !prefersReducedMotion ? { scale: 1.06, rotate: [-1, 2, 0] } : undefined}
        whileTap={interactive && !prefersReducedMotion ? { scale: 0.94 } : undefined}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className={`relative inline-flex items-center justify-center focus:outline-none ${
          interactive ? 'cursor-pointer' : 'cursor-default pointer-events-none'
        }`}
        aria-label={interactive ? 'Say hi to Santa Claus' : undefined}
        title={interactive ? 'Click Santa for a holiday greeting!' : undefined}
      >
        <svg
          viewBox="0 0 140 130"
          className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_10px_22px_rgba(220,38,38,0.22)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Soft festive halo behind Santa */}
          <circle cx="70" cy="68" r="52" fill="url(#santaGlow)" />

          {/* Coat / Shoulders */}
          <path
            d="M28 122C28 96 45 84 70 84C95 84 112 96 112 122H28Z"
            fill="#DC2626"
          />
          {/* Coat center white fur trim */}
          <rect x="64" y="88" width="12" height="34" rx="5" fill="#F8FAFC" />
          {/* Belt */}
          <rect x="33" y="106" width="74" height="8" rx="3" fill="#1E293B" />
          {/* Gold belt buckle */}
          <rect x="61" y="104" width="18" height="12" rx="3" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <rect x="65" y="107" width="10" height="6" rx="1.5" fill="#1E293B" />

          {/* Waving Left Hand (Santa's right) */}
          <g>
            <path
              d="M34 102C24 96 19 86 22 76"
              stroke="#DC2626"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle cx="22" cy="74" r="7.5" fill="#F8FAFC" />
            <circle cx="21" cy="72" r="6" fill="#B91C1C" />
          </g>

          {/* Right Arm holding golden garage wrench */}
          <g>
            <path
              d="M106 102C116 97 120 88 117 79"
              stroke="#DC2626"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Golden Wrench */}
            <path
              d="M118 57L118 82"
              stroke="#FBBF24"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="118" cy="54" r="6" fill="#FBBF24" />
            <circle cx="118" cy="52.5" r="2.6" fill="#0F172A" />
            <circle cx="117" cy="79" r="7" fill="#F8FAFC" />
            <circle cx="117" cy="79" r="5.5" fill="#B91C1C" />
          </g>

          {/* Head / Face */}
          <circle cx="70" cy="60" r="24" fill="#FDBA9B" />

          {/* Rosy Cheeks */}
          <ellipse cx="56" cy="63" rx="4.5" ry="3" fill="#F87171" fillOpacity="0.55" />
          <ellipse cx="84" cy="63" rx="4.5" ry="3" fill="#F87171" fillOpacity="0.55" />

          {/* Friendly Eyes */}
          <circle cx="60.5" cy="55" r="2.6" fill="#0F172A" />
          <circle cx="61.3" cy="54.1" r="0.9" fill="#FFFFFF" />
          <circle cx="79.5" cy="55" r="2.6" fill="#0F172A" />
          <circle cx="80.3" cy="54.1" r="0.9" fill="#FFFFFF" />

          {/* Eyebrows */}
          <path d="M55 49.5C58 47.5 62 47.5 64 49.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M76 49.5C78 47.5 82 47.5 85 49.5" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />

          {/* Fluffy White Beard */}
          <path
            d="M45 60C44 76 54 96 70 96C86 96 96 76 95 60C90 66 83 68 70 68C57 68 50 66 45 60Z"
            fill="#FFFFFF"
          />
          <circle cx="56" cy="84" r="7" fill="#FFFFFF" />
          <circle cx="70" cy="89" r="8" fill="#FFFFFF" />
          <circle cx="84" cy="84" r="7" fill="#FFFFFF" />

          {/* Mustache */}
          <path
            d="M70 62C64 62 59 66 54 65C56 70 63 71 70 67C77 71 84 70 86 65C81 66 76 62 70 62Z"
            fill="#F8FAFC"
          />
          {/* Nose */}
          <circle cx="70" cy="60.5" r="4.2" fill="#EF4444" />
          <circle cx="68.8" cy="59.4" r="1.2" fill="#FCA5A5" />

          {/* Santa Hat */}
          <path
            d="M44 46C46 25 60 14 78 17C91 19 101 29 103 40L95 45C91 37 85 35 76 35C62 35 52 40 44 46Z"
            fill="#DC2626"
          />
          {/* Hat fold / tail */}
          <path
            d="M84 18C97 20 107 28 110 38L100 41C98 33 92 28 84 26V18Z"
            fill="#B91C1C"
          />
          {/* Hat Pom-Pom */}
          <circle cx="107" cy="40" r="6.5" fill="#FFFFFF" />
          {/* Hat White Fur Brim */}
          <rect x="41" y="40" width="58" height="12" rx="6" fill="#FFFFFF" />

          {/* Sparkle Stars */}
          <path d="M24 30L26 35L31 37L26 39L24 44L22 39L17 37L22 35L24 30Z" fill="#FBBF24" />
          <path d="M116 24L117.5 28L121.5 29.5L117.5 31L116 35L114.5 31L110.5 29.5L114.5 28L116 24Z" fill="#34D399" />

          <defs>
            <radialGradient id="santaGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(70 68) rotate(90) scale(52)">
              <stop stopColor="#EF4444" stopOpacity="0.18" />
              <stop offset="0.6" stopColor="#FBBF24" stopOpacity="0.08" />
              <stop offset="1" stopColor="#EF4444" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </motion.button>
    </div>
  );
};

/**
 * Festive Christmas Tree with ornaments and wrapped gifts under it.
 */
export const ChristmasTreeWithGifts: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 96 110"
    className={`w-16 h-20 sm:w-20 sm:h-24 select-none pointer-events-none ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Trunk */}
    <rect x="42" y="84" width="12" height="14" rx="2" fill="#78350F" />
    {/* Tree Tiers */}
    <path d="M48 14L24 44H72L48 14Z" fill="#15803D" />
    <path d="M48 30L18 66H78L48 30Z" fill="#166534" />
    <path d="M48 48L14 86H82L48 48Z" fill="#14532D" />
    {/* Star on Top */}
    <path d="M48 4L50.8 10.5L57.8 11.2L52.5 15.8L54 22.6L48 19L42 22.6L43.5 15.8L38.2 11.2L45.2 10.5L48 4Z" fill="#FBBF24" />
    {/* Ornaments */}
    <circle cx="42" cy="37" r="3" fill="#EF4444" className="christmas-bulb" />
    <circle cx="56" cy="40" r="2.8" fill="#FBBF24" className="christmas-bulb" style={{ animationDelay: '0.5s' }} />
    <circle cx="35" cy="58" r="3.2" fill="#38BDF8" className="christmas-bulb" style={{ animationDelay: '0.9s' }} />
    <circle cx="51" cy="54" r="3" fill="#EF4444" className="christmas-bulb" style={{ animationDelay: '0.3s' }} />
    <circle cx="62" cy="61" r="2.8" fill="#FBBF24" className="christmas-bulb" style={{ animationDelay: '1.1s' }} />
    <circle cx="30" cy="76" r="3.2" fill="#FBBF24" className="christmas-bulb" style={{ animationDelay: '0.7s' }} />
    <circle cx="47" cy="74" r="3.2" fill="#38BDF8" className="christmas-bulb" style={{ animationDelay: '0.2s' }} />
    <circle cx="66" cy="78" r="3.2" fill="#EF4444" className="christmas-bulb" style={{ animationDelay: '1.3s' }} />
    {/* Gift Boxes */}
    <rect x="16" y="88" width="18" height="14" rx="2.5" fill="#DC2626" />
    <rect x="23" y="88" width="4" height="14" fill="#FBBF24" />
    <rect x="16" y="93" width="18" height="3.5" fill="#FBBF24" />
    <rect x="62" y="90" width="16" height="12" rx="2.5" fill="#0284C7" />
    <rect x="68" y="90" width="4" height="12" fill="#F8FAFC" />
  </svg>
);

/**
 * Dynamic Christmas Countdown badge.
 */
export const ChristmasCountdownBadge: React.FC<{ className?: string }> = ({ className = '' }) => {
  const now = new Date();
  const year = now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear();
  const christmas = new Date(year, 11, 25);
  const diffDays = Math.ceil((christmas.getTime() - now.setHours(0, 0, 0, 0)) / (1000 * 60 * 60 * 24));

  const label =
    diffDays === 0
      ? 'Merry Christmas Today!'
      : diffDays === 1
        ? '1 Day Until Christmas'
        : `${diffDays} Days Until Christmas`;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 dark:bg-amber-400/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-[10px] font-mono font-bold uppercase tracking-wider ${className}`}
    >
      <Gift className="w-3 h-3 text-red-500 dark:text-red-400" />
      <span>{label}</span>
    </span>
  );
};

/**
 * Subtle festive holiday string lights bar for card tops and headers.
 */
export const ChristmasLightsBar: React.FC<{ className?: string }> = ({ className = '' }) => {
  const bulbs = [
    { color: '#EF4444', delay: '0s' },
    { color: '#10B981', delay: '0.4s' },
    { color: '#FBBF24', delay: '0.8s' },
    { color: '#EF4444', delay: '1.2s' },
    { color: '#38BDF8', delay: '0.3s' },
    { color: '#10B981', delay: '0.7s' },
    { color: '#FBBF24', delay: '1.1s' },
    { color: '#EF4444', delay: '0.5s' },
    { color: '#10B981', delay: '0.9s' },
  ];

  return (
    <div
      className={`w-full flex items-center justify-between px-4 py-1.5 pointer-events-none select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {bulbs.map((bulb, index) => (
        <div key={index} className="flex flex-col items-center">
          <span className="w-1.5 h-1.5 rounded-t-xs bg-slate-500/70 dark:bg-slate-400/60" />
          <span
            className="w-2.5 h-3.5 rounded-full christmas-bulb"
            style={{
              backgroundColor: bulb.color,
              boxShadow: `0 0 8px ${bulb.color}`,
              animationDelay: bulb.delay,
            }}
          />
        </div>
      ))}
    </div>
  );
};

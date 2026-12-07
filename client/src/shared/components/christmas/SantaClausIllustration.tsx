import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Custom vector Santa Claus illustration for the Login & Christmas screens.
 * Designed to fit MOMZ'Z Auto Garage with a cheerful holiday vibe and clean SVG craft.
 */
export const SantaClausIllustration: React.FC<{ className?: string }> = ({ className = '' }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 140 130"
        className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_10px_22px_rgba(220,38,38,0.28)]"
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
            <stop stopColor="#EF4444" stopOpacity="0.22" />
            <stop offset="0.6" stopColor="#10B981" stopOpacity="0.1" />
            <stop offset="1" stopColor="#EF4444" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </motion.div>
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
          <span className="w-1.5 h-1.5 rounded-t-xs bg-emerald-800/80 dark:bg-emerald-300/60" />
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

import { motion } from "framer-motion";

export const MountainScene = ({ className = "" }: { className?: string }) => (
  <div className={`absolute inset-x-0 bottom-0 ${className}`} aria-hidden>
    <svg
      viewBox="0 0 1440 500"
      className="w-full h-auto"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="m1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="hsl(155 28% 55%)" />
          <stop offset="100%" stopColor="hsl(160 32% 32%)" />
        </linearGradient>
        <linearGradient id="m2" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="hsl(150 22% 65%)" />
          <stop offset="100%" stopColor="hsl(155 25% 42%)" />
        </linearGradient>
        <linearGradient id="m3" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="hsl(35 45% 90%)" />
          <stop offset="100%" stopColor="hsl(30 30% 78%)" />
        </linearGradient>
      </defs>
      {/* Sun */}
      <motion.circle
        cx="1100"
        cy="120"
        r="60"
        fill="hsl(355 80% 82%)"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 0.7, y: 0 }}
        transition={{ duration: 2 }}
      />
      {/* Back mountains */}
      <motion.path
        d="M0 320 L180 180 L340 280 L520 140 L720 260 L900 170 L1100 290 L1280 200 L1440 300 L1440 500 L0 500 Z"
        fill="url(#m2)"
        opacity="0.7"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 0.7 }}
        transition={{ duration: 1.4 }}
      />
      {/* Mid mountains */}
      <motion.path
        d="M0 380 L160 260 L320 360 L500 230 L700 350 L880 250 L1080 360 L1260 270 L1440 360 L1440 500 L0 500 Z"
        fill="url(#m1)"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.2 }}
      />
      {/* Front hills */}
      <motion.path
        d="M0 440 L240 360 L480 430 L760 380 L1040 440 L1280 380 L1440 430 L1440 500 L0 500 Z"
        fill="url(#m3)"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.8, delay: 0.4 }}
      />
    </svg>
  </div>
);

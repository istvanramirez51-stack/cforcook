import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useAnimationFrame,
  useMotionValue,
  useInView,
} from "motion/react";

// Custom mathematical wrap helper to keep values within set boundaries
const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

interface VelocityMinterProps {
  baseVelocity: number;
  children: string;
}

function ParqueeItem({ children, baseVelocity = 100 }: VelocityMinterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false });

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 100,
    stiffness: 80,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 0.4], {
    clamp: false,
  });

  // We wrap the X coordinate to prevent infinite values
  const x = useTransform(baseX, (v: number) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef<number>(1);
  useAnimationFrame((t, delta) => {
    if (!isInView) return; // Optimize: suspend calculations when offscreen

    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    // Speed up and direct scroll reaction based on velocity
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div ref={containerRef} className="flex flex-nowrap overflow-hidden whitespace-nowrap py-3 bg-transparent select-none uppercase tracking-[0.2em]">
      <motion.div style={{ x }} className="flex whitespace-nowrap text-lg sm:text-2xl font-black select-none gap-10">
        <span className="text-amber-600 font-extrabold font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-emerald-900 font-black font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-amber-600 font-extrabold font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-emerald-900 font-black font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-amber-600 font-extrabold font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-emerald-900 font-black font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-amber-600 font-extrabold font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-emerald-900 font-black font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-amber-600 font-extrabold font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-emerald-900 font-black font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-amber-600 font-extrabold font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-emerald-900 font-black font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-amber-600 font-extrabold font-display">{children}</span>
        <span className="text-emerald-300 font-light">•</span>
        <span className="text-emerald-900 font-black font-display">{children}</span>
      </motion.div>
    </div>
  );
}

export default function ScrollVelocity() {
  return (
    <div className="relative py-12 flex flex-col gap-4 overflow-hidden border-y border-emerald-500/10 bg-white/70 backdrop-blur-md z-20 shadow-xs">
      {/* Decorative ambient background line */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 via-transparent to-amber-500/5 pointer-events-none"></div>
      
      <ParqueeItem baseVelocity={-0.3}>
        C For Cook Sir • FUTURE OF CULINARY EXCELLENCE • HIGH PRECISION GASTRONOMY • PURE ARTISAN VIBE
      </ParqueeItem>
      <ParqueeItem baseVelocity={0.3}>
        NOUVEAU BISTRO GLASS DESIGN • PRESERVE FRESH FLAVORS • DISCOVER MOLECULAR DESIGN
      </ParqueeItem>
    </div>
  );
}

'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface HeroTextProps {
  className?: string;
}

export const HeroText: React.FC<HeroTextProps> = ({ className = '' }) => {
  // Astra transition variants matching the 3-second load effect
  const leftVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1], // easeOutExpo
        delay: 0.3,
      },
    },
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1],
        delay: 0.3,
      },
    },
  };

  const cueVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
        delay: 1.2,
      },
    },
  };

  return (
    <div
      className={`pointer-events-none absolute inset-0 z-10 flex flex-col justify-between p-6 sm:p-10 md:p-14 lg:p-20 select-none ${className}`}
    >
      {/* Top spacer for navbar clearance */}
      <div className="h-16 sm:h-20" />

      {/* Main Mid-Hero Typography Container:
          Far Left aligned & Far Right aligned, with the center completely empty
          to showcase the 3D rotating DNA particle system */}
      <div className="flex-1 flex flex-col md:flex-row items-start md:items-center justify-between gap-12 sm:gap-16 w-full max-w-[1700px] mx-auto">
        
        {/* Far Left: "SOFTWARE ENGINEERING" */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={leftVariants}
          className="text-left max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-zinc-400 font-semibold">
              Software Engineering &amp; Applied ML
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-[-0.05em] text-white uppercase leading-[0.88] font-sans">
            Software
            <br />
            Engineering
          </h1>

          <p className="mt-4 sm:mt-5 text-xs sm:text-sm font-normal text-zinc-400 max-w-xs sm:max-w-sm leading-relaxed tracking-tight">
            Building backend Python applications, relational PostgreSQL systems, Dockerized deployments, and applied ML/AI workflows.
          </p>
        </motion.div>

        {/* Center Canvas Clearance: Intentionally empty to showcase 3D Particle Helix */}
        <div className="hidden lg:block flex-1 min-w-[200px]" aria-hidden="true" />

        {/* Far Right: "ADITYA KOTHARI" */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={rightVariants}
          className="text-left md:text-right max-w-sm sm:max-w-md lg:max-w-lg xl:max-w-xl self-end md:self-center"
        >
          <div className="flex items-center md:justify-end gap-2 mb-3">
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-zinc-400 font-semibold">
              CS Undergrad · JECRC Univ, Jaipur
            </span>
            <span className="hidden md:inline-block w-1.5 h-1.5 rounded-full bg-zinc-400" />
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-[-0.05em] text-white uppercase leading-[0.88] font-sans">
            Aditya
            <br />
            Kothari
          </h2>

          <p className="mt-4 sm:mt-5 text-xs sm:text-sm font-normal text-zinc-400 max-w-xs sm:max-w-sm leading-relaxed tracking-tight md:ml-auto">
            9.48/10.0 CGPA · Merit Scholarship · Peer-reviewed Elsevier &amp; IEEE publications in applied machine learning.
          </p>
        </motion.div>
      </div>

      {/* Bottom Subtle Scroll Cue */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={cueVariants}
        className="w-full flex flex-col items-center justify-center pt-8 pb-2 text-center"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.35em] text-zinc-400 font-medium">
            Scroll to explore
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-zinc-500 to-transparent animate-pulse" />
        </div>
      </motion.div>
    </div>
  );
};

export default HeroText;

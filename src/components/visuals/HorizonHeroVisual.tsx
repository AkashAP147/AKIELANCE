"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

/**
 * Original architectural hero visual inspired by a horizon, expanding space,
 * and the intersection of human ambition and precision engineering.
 */
export function HorizonHeroVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="relative w-full aspect-[4/3] max-w-[560px] mx-auto select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 560 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <radialGradient id="horizonGlow" cx="50%" cy="68%" r="55%">
            <stop offset="0%" stopColor="#5EB8E8" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#5EB8E8" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#070A10" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="skyArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5EB8E8" stopOpacity="0" />
            <stop offset="50%" stopColor="#5EB8E8" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#5EB8E8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="horizonLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F4F4F1" stopOpacity="0.05" />
            <stop offset="25%" stopColor="#F4F4F1" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#5EB8E8" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#F4F4F1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F4F4F1" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Subtle atmospheric sky field */}
        <rect x="0" y="0" width="560" height="420" fill="url(#horizonGlow)" />

        {/* Architectural vertical meridian ticks */}
        <line x1="280" y1="36" x2="280" y2="384" stroke="#F4F4F1" strokeOpacity="0.08" strokeDasharray="3 6" />
        <line x1="140" y1="90" x2="140" y2="330" stroke="#F4F4F1" strokeOpacity="0.04" />
        <line x1="420" y1="90" x2="420" y2="330" stroke="#F4F4F1" strokeOpacity="0.04" />

        {/* Expanding orbital arcs above the horizon */}
        <motion.path
          d="M 60 285 A 220 220 0 0 1 500 285"
          stroke="#F4F4F1"
          strokeOpacity="0.1"
          strokeWidth="1"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 105 285 A 175 175 0 0 1 455 285"
          stroke="url(#skyArc)"
          strokeWidth="1.25"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 155 285 A 125 125 0 0 1 405 285"
          stroke="#F4F4F1"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="4 5"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Subtle lower reflection / depth grid below horizon */}
        <line x1="80" y1="312" x2="480" y2="312" stroke="#F4F4F1" strokeOpacity="0.06" />
        <line x1="120" y1="340" x2="440" y2="340" stroke="#F4F4F1" strokeOpacity="0.04" />
        <line x1="170" y1="368" x2="390" y2="368" stroke="#F4F4F1" strokeOpacity="0.025" />

        {/* Primary Horizon Plane */}
        <motion.line
          x1="28"
          y1="285"
          x2="532"
          y2="285"
          stroke="url(#horizonLine)"
          strokeWidth="1.5"
          initial={prefersReducedMotion ? false : { scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Rising Vector / Apex Geometry (echoing AKIELANCE mark) */}
        <motion.path
          d="M 196 285 L 280 118 L 364 285"
          stroke="#F4F4F1"
          strokeOpacity="0.72"
          strokeWidth="1.25"
          strokeLinejoin="round"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Ascending Trajectory Line */}
        <motion.line
          x1="215"
          y1="242"
          x2="372"
          y2="164"
          stroke="#5EB8E8"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Coordinate Nodes */}
        <circle cx="280" cy="118" r="3.5" fill="#070A10" stroke="#5EB8E8" strokeWidth="1.5" />
        <circle cx="280" cy="285" r="3" fill="#5EB8E8" />
        <circle cx="196" cy="285" r="2.5" fill="#F4F4F1" fillOpacity="0.7" />
        <circle cx="364" cy="285" r="2.5" fill="#F4F4F1" fillOpacity="0.7" />

        {/* Technical Corner Annotations */}
        <text
          x="32"
          y="272"
          fill="#94A0B4"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
          letterSpacing="0.14em"
        >
          00° HORIZON
        </text>
        <text
          x="432"
          y="272"
          fill="#5EB8E8"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
          letterSpacing="0.14em"
        >
          CIEL // SKY
        </text>
        <text
          x="292"
          y="112"
          fill="#94A0B4"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
          letterSpacing="0.12em"
        >
          APEX 01
        </text>
      </svg>
    </div>
  );
}

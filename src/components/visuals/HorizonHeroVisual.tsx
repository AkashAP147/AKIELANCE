"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Interactive, scroll-linked architectural hero visual inspired by a horizon,
 * expanding orbital space, and the AKIELANCE 'A' apex.
 * Combines continuous orbital rotation, pointer parallax, and scroll expansion.
 */
export function HorizonHeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-driven expansion & orbital rotation as the user scrolls down
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scrollOrbitRotate = useTransform(scrollYProgress, [0, 1], [0, 38]);
  const scrollApexY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  // Subtle pointer parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 22 });

  const innerParallaxX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const innerParallaxY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const outerParallaxX = useTransform(smoothX, [-1, 1], [8, -8]);
  const outerParallaxY = useTransform(smoothY, [-1, 1], [6, -6]);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <motion.div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={prefersReducedMotion ? undefined : { scale: scrollScale }}
      className="relative w-full aspect-[4/3] max-w-[560px] mx-auto select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 560 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <radialGradient id="horizonGlow" cx="50%" cy="68%" r="55%">
            <stop offset="0%" stopColor="#5EB8E8" stopOpacity="0.2" />
            <stop offset="55%" stopColor="#5EB8E8" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#070A10" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="skyArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5EB8E8" stopOpacity="0" />
            <stop offset="50%" stopColor="#5EB8E8" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#5EB8E8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="horizonLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F4F4F1" stopOpacity="0.05" />
            <stop offset="25%" stopColor="#F4F4F1" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#5EB8E8" stopOpacity="0.95" />
            <stop offset="75%" stopColor="#F4F4F1" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F4F4F1" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Subtle atmospheric sky field */}
        <rect x="0" y="0" width="560" height="420" fill="url(#horizonGlow)" />

        {/* Architectural vertical meridian ticks */}
        <line x1="280" y1="24" x2="280" y2="396" stroke="#F4F4F1" strokeOpacity="0.08" strokeDasharray="3 6" />
        <line x1="140" y1="84" x2="140" y2="336" stroke="#F4F4F1" strokeOpacity="0.045" />
        <line x1="420" y1="84" x2="420" y2="336" stroke="#F4F4F1" strokeOpacity="0.045" />

        {/* Outer surrounding orbital ring (scroll + continuous slow rotation) */}
        <motion.g
          style={{
            originX: "280px",
            originY: "285px",
            rotate: prefersReducedMotion ? 0 : scrollOrbitRotate,
            x: prefersReducedMotion ? 0 : outerParallaxX,
            y: prefersReducedMotion ? 0 : outerParallaxY,
          }}
        >
          <motion.circle
            cx="280"
            cy="285"
            r="224"
            stroke="#F4F4F1"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="6 10"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 85, repeat: Infinity, ease: "linear" }}
            style={{ originX: "280px", originY: "285px" }}
          />
          {/* Orbiting satellite node on outer ring */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            style={{ originX: "280px", originY: "285px" }}
          >
            <circle cx="280" cy="61" r="2.75" fill="#5EB8E8" fillOpacity="0.85" />
            <circle cx="280" cy="61" r="7" stroke="#5EB8E8" strokeOpacity="0.25" strokeWidth="1" />
          </motion.g>
        </motion.g>

        {/* Middle & Inner orbital arcs surrounding the A */}
        <motion.g
          style={{
            x: prefersReducedMotion ? 0 : outerParallaxX,
            y: prefersReducedMotion ? 0 : outerParallaxY,
          }}
        >
          <motion.path
            d="M 60 285 A 220 220 0 0 1 500 285"
            stroke="#F4F4F1"
            strokeOpacity="0.12"
            strokeWidth="1"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 105 285 A 175 175 0 0 1 455 285"
            stroke="url(#skyArc)"
            strokeWidth="1.35"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.circle
            cx="280"
            cy="285"
            r="128"
            stroke="#5EB8E8"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="3 7"
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 54, repeat: Infinity, ease: "linear" }}
            style={{ originX: "280px", originY: "285px" }}
          />
        </motion.g>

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

        {/* Rising Vector / 'A' Apex Geometry (scroll + pointer parallax) */}
        <motion.g
          style={{
            x: prefersReducedMotion ? 0 : innerParallaxX,
            y: prefersReducedMotion ? 0 : scrollApexY,
          }}
        >
          <motion.g
            style={{
              y: prefersReducedMotion ? 0 : innerParallaxY,
            }}
          >
            <motion.path
              d="M 196 285 L 280 118 L 364 285"
              stroke="#F4F4F1"
              strokeOpacity="0.82"
              strokeWidth="1.4"
              strokeLinejoin="round"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Ascending Trajectory Crossbar */}
            <motion.line
              x1="215"
              y1="242"
              x2="372"
              y2="164"
              stroke="#5EB8E8"
              strokeWidth="1.65"
              strokeLinecap="round"
              initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Apex beacon pulse */}
            {!prefersReducedMotion && (
              <motion.circle
                cx="280"
                cy="118"
                r="10"
                stroke="#5EB8E8"
                strokeWidth="1"
                initial={{ scale: 0.5, opacity: 0.6 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                style={{ originX: "280px", originY: "118px" }}
              />
            )}

            <circle cx="280" cy="118" r="3.5" fill="#070A10" stroke="#5EB8E8" strokeWidth="1.5" />
            <circle cx="196" cy="285" r="2.5" fill="#F4F4F1" fillOpacity="0.75" />
            <circle cx="364" cy="285" r="2.5" fill="#F4F4F1" fillOpacity="0.75" />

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
          </motion.g>
        </motion.g>

        <circle cx="280" cy="285" r="3" fill="#5EB8E8" />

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
      </svg>
    </motion.div>
  );
}

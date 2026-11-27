"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { ProjectVisualType } from "@/data/projects";

interface ProjectVisualProps {
  type: ProjectVisualType;
  className?: string;
}

/**
 * Custom architectural SVG visuals for each project category,
 * with subtle scroll-triggered path drawing and ambient motion.
 */
export function ProjectVisual({ type, className = "" }: ProjectVisualProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`relative overflow-hidden bg-midnight border border-white/10 ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-horizon-grid opacity-60 transition-transform duration-700 group-hover:scale-[1.03]" />

      {type === "analytics" && (
        <svg viewBox="0 0 480 280" fill="none" className="relative z-10 w-full h-full">
          <line x1="48" y1="224" x2="432" y2="224" stroke="#F4F4F1" strokeOpacity="0.2" />
          <line x1="48" y1="168" x2="432" y2="168" stroke="#F4F4F1" strokeOpacity="0.07" strokeDasharray="4 4" />
          <line x1="48" y1="112" x2="432" y2="112" stroke="#F4F4F1" strokeOpacity="0.07" strokeDasharray="4 4" />
          <line x1="48" y1="56" x2="432" y2="56" stroke="#F4F4F1" strokeOpacity="0.07" strokeDasharray="4 4" />

          <rect x="76" y="148" width="32" height="76" fill="#131A29" stroke="#F4F4F1" strokeOpacity="0.22" />
          <rect x="132" y="120" width="32" height="104" fill="#131A29" stroke="#F4F4F1" strokeOpacity="0.28" />
          <rect x="188" y="132" width="32" height="92" fill="#131A29" stroke="#F4F4F1" strokeOpacity="0.28" />
          <rect x="244" y="96" width="32" height="128" fill="#131A29" stroke="#5EB8E8" strokeOpacity="0.7" />
          <rect x="300" y="80" width="32" height="144" fill="#5EB8E8" fillOpacity="0.16" stroke="#5EB8E8" />
          <rect x="356" y="64" width="32" height="160" fill="#5EB8E8" fillOpacity="0.22" stroke="#5EB8E8" />

          <motion.path
            d="M 92 142 L 148 114 L 204 126 L 260 90 L 316 74 L 372 58"
            stroke="#5EB8E8"
            strokeWidth="1.75"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          />
          <circle cx="372" cy="58" r="4" fill="#5EB8E8" />
          <circle cx="316" cy="74" r="3" fill="#070A10" stroke="#5EB8E8" strokeWidth="1.5" />
          <circle cx="260" cy="90" r="3" fill="#070A10" stroke="#5EB8E8" strokeWidth="1.5" />
        </svg>
      )}

      {type === "vision" && (
        <svg viewBox="0 0 480 280" fill="none" className="relative z-10 w-full h-full">
          <rect x="116" y="42" width="248" height="196" stroke="#F4F4F1" strokeOpacity="0.16" />
          <path d="M 116 62 L 116 42 L 136 42" stroke="#5EB8E8" strokeWidth="1.75" />
          <path d="M 344 42 L 364 42 L 364 62" stroke="#5EB8E8" strokeWidth="1.75" />
          <path d="M 116 218 L 116 238 L 136 238" stroke="#5EB8E8" strokeWidth="1.75" />
          <path d="M 344 238 L 364 238 L 364 218" stroke="#5EB8E8" strokeWidth="1.75" />

          <path
            d="M 212 78 L 240 68 L 268 78 L 298 104 L 284 126 L 272 118 L 272 206 L 208 206 L 208 118 L 196 126 L 182 104 Z"
            stroke="#F4F4F1"
            strokeOpacity="0.65"
            strokeWidth="1.4"
            fill="#5EB8E8"
            fillOpacity="0.06"
          />
          <circle cx="240" cy="68" r="3" fill="#5EB8E8" />
          <circle cx="212" cy="78" r="3" fill="#5EB8E8" />
          <circle cx="268" cy="78" r="3" fill="#5EB8E8" />
          <circle cx="208" cy="142" r="2.5" fill="#F4F4F1" fillOpacity="0.7" />
          <circle cx="272" cy="142" r="2.5" fill="#F4F4F1" fillOpacity="0.7" />

          <motion.line
            x1="132"
            y1="142"
            x2="348"
            y2="142"
            stroke="#5EB8E8"
            strokeOpacity="0.65"
            strokeDasharray="4 4"
            animate={prefersReducedMotion ? undefined : { y: [-52, 52, -52] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      )}

      {type === "infrastructure" && (
        <svg viewBox="0 0 480 280" fill="none" className="relative z-10 w-full h-full">
          <motion.circle
            cx="240"
            cy="140"
            r="76"
            stroke="#F4F4F1"
            strokeOpacity="0.12"
            strokeDasharray="4 4"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            style={{ originX: "240px", originY: "140px" }}
          />
          <circle cx="240" cy="140" r="44" stroke="#5EB8E8" strokeOpacity="0.45" />
          <circle cx="240" cy="140" r="8" fill="#5EB8E8" />

          <line x1="92" y1="74" x2="240" y2="140" stroke="#F4F4F1" strokeOpacity="0.22" />
          <line x1="388" y1="74" x2="240" y2="140" stroke="#F4F4F1" strokeOpacity="0.22" />
          <line x1="92" y1="206" x2="240" y2="140" stroke="#F4F4F1" strokeOpacity="0.22" />
          <line x1="388" y1="206" x2="240" y2="140" stroke="#5EB8E8" strokeOpacity="0.6" />

          <rect x="64" y="60" width="56" height="28" rx="2" fill="#0C111C" stroke="#F4F4F1" strokeOpacity="0.3" />
          <rect x="360" y="60" width="56" height="28" rx="2" fill="#0C111C" stroke="#F4F4F1" strokeOpacity="0.3" />
          <rect x="64" y="192" width="56" height="28" rx="2" fill="#0C111C" stroke="#F4F4F1" strokeOpacity="0.3" />
          <rect x="360" y="192" width="56" height="28" rx="2" fill="#0C111C" stroke="#5EB8E8" strokeOpacity="0.8" />

          <circle cx="78" cy="74" r="3" fill="#5EB8E8" />
          <circle cx="374" cy="74" r="3" fill="#5EB8E8" />
          <circle cx="78" cy="206" r="3" fill="#5EB8E8" />
          <motion.circle
            cx="374"
            cy="206"
            r="3"
            fill="#5EB8E8"
            animate={prefersReducedMotion ? undefined : { opacity: [1, 0.3, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      )}

      {type === "systems" && (
        <svg viewBox="0 0 480 280" fill="none" className="relative z-10 w-full h-full">
          <motion.rect
            x="96"
            y="56"
            width="288"
            height="44"
            rx="2"
            fill="#0C111C"
            stroke="#F4F4F1"
            strokeOpacity="0.25"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          />
          <motion.rect
            x="96"
            y="118"
            width="136"
            height="44"
            rx="2"
            fill="#0C111C"
            stroke="#5EB8E8"
            strokeOpacity="0.7"
            initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          />
          <motion.rect
            x="248"
            y="118"
            width="136"
            height="44"
            rx="2"
            fill="#0C111C"
            stroke="#F4F4F1"
            strokeOpacity="0.25"
            initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          />
          <motion.rect
            x="96"
            y="180"
            width="288"
            height="44"
            rx="2"
            fill="#5EB8E8"
            fillOpacity="0.08"
            stroke="#F4F4F1"
            strokeOpacity="0.25"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />

          <line x1="164" y1="100" x2="164" y2="118" stroke="#5EB8E8" />
          <line x1="316" y1="100" x2="316" y2="118" stroke="#F4F4F1" strokeOpacity="0.3" />
          <line x1="164" y1="162" x2="164" y2="180" stroke="#5EB8E8" />
          <line x1="316" y1="162" x2="316" y2="180" stroke="#F4F4F1" strokeOpacity="0.3" />
        </svg>
      )}
    </div>
  );
}

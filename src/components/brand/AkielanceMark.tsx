import React from "react";

interface BrandSymbolProps {
  className?: string;
  size?: number;
}

/**
 * Minimal AKIELANCE geometric symbol:
 * Combines a clean horizon baseline, an architectural 'A' apex,
 * and a rising meridian line into open space.
 * Designed to work in black, white, or monochrome at any scale.
 */
export function AkielanceSymbol({ className = "", size = 28 }: BrandSymbolProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Horizon baseline */}
      <line
        x1="3"
        y1="24"
        x2="29"
        y2="24"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Architectural A apex rising from the horizon */}
      <path
        d="M8.5 24L16 6.5L23.5 24"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Rising horizon crossbar / ascending line */}
      <path
        d="M11.5 18.5L22.5 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-sky-accent"
      />
    </svg>
  );
}

interface WordmarkProps {
  className?: string;
  showSymbol?: boolean;
  symbolSize?: number;
}

export function AkielanceWordmark({
  className = "",
  showSymbol = true,
  symbolSize = 24,
}: WordmarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {showSymbol && <AkielanceSymbol size={symbolSize} className="shrink-0" />}
      <span className="font-display text-[15px] font-semibold tracking-[0.24em] uppercase leading-none">
        AKIELANCE
      </span>
    </span>
  );
}

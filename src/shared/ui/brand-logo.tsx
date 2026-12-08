"use client";

import React from "react";

interface BrandLogoProps {
  inverted?: boolean;
  subtitle?: string;
}

export function BrandLogo({ inverted = false, subtitle = "BOTANICAL EXPORT" }: BrandLogoProps) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Custom Botanical Leaf Crest */}
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl border shadow-sm transition-colors ${
          inverted
            ? "bg-white/10 border-white/20 text-[#5ce0a8]"
            : "bg-[#d6efe3]/75 dark:bg-[#18a86b]/15 border-[#0d7a4e]/25 dark:border-[#5ce0a8]/30 text-[#0d7a4e] dark:text-[#5ce0a8]"
        }`}
      >
        <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
          <path
            d="M16 27V11M16 27C11.5 23.5 8 18.5 8 12.5C8 8.5 11.5 5 16 5C20.5 5 24 8.5 24 12.5C24 18.5 20.5 23.5 16 27Z"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 14.5C13.5 13 11.5 11 10.5 8.5M16 18.5C18.8 17 21 14.8 22 12M16 22C13.8 20.8 12.2 19 11.2 17"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Editorial Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-[19px] sm:text-[21px] font-bold tracking-tight ${
            inverted ? "text-white" : "text-[#0b1510] dark:text-[#f7faf8]"
          }`}
        >
          HERBALORA
        </span>
        <span
          className={`text-[9px] font-bold tracking-[0.22em] uppercase mt-1 ${
            inverted ? "text-[#5ce0a8]" : "text-[#0d7a4e] dark:text-[#5ce0a8]"
          }`}
        >
          {subtitle}
        </span>
      </div>
    </div>
  );
}

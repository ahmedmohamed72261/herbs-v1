import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background dark:bg-dark-background botanical-mesh">
      <div className="glass-panel rounded-3xl px-10 py-8 flex flex-col items-center text-center">
        <div className="relative w-14 h-14 mb-4 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-2 border-[#d6efe3] dark:border-[#1f3329] border-t-[#0d7a4e] dark:border-t-[#5ce0a8] animate-spin" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#0d7a4e] dark:bg-[#5ce0a8] animate-pulse" />
        </div>
        <span className="font-display text-lg font-bold text-[#0b1510] dark:text-[#f7faf8]">
          HERBALORA
        </span>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/src/shared/i18n/language-provider";

export function GlobalLoading() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const isEn = lang === "en";
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 650);
    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="global-loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-white/88 dark:bg-[#080f0c]/90 backdrop-blur-2xl"
        >
          {/* Ambient Emerald & Mint Glows */}
          <div className="pointer-events-none absolute w-96 h-96 rounded-full bg-[#d6efe3]/70 dark:bg-[#18a86b]/15 blur-[110px]" />

          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="relative glass-panel rounded-3xl px-10 py-9 flex flex-col items-center text-center max-w-xs w-[88%]"
          >
            {/* Orbital Spinner + Botanical Leaf Emblem */}
            <div className="relative w-20 h-20 flex items-center justify-center mb-5">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-[#d6efe3] dark:border-[#1f3329] border-t-[#0d7a4e] dark:border-t-[#5ce0a8]"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 rounded-full border border-dashed border-[#0d7a4e]/35 dark:border-[#5ce0a8]/35"
              />
              <div className="w-11 h-11 rounded-2xl bg-[#d6efe3]/75 dark:bg-[#18a86b]/20 border border-[#0d7a4e]/25 dark:border-[#5ce0a8]/30 flex items-center justify-center text-[#0d7a4e] dark:text-[#5ce0a8]">
                <svg viewBox="0 0 32 32" fill="none" className="w-6 h-6">
                  <path
                    d="M16 27V11M16 27C11.5 23.5 8 18.5 8 12.5C8 8.5 11.5 5 16 5C20.5 5 24 8.5 24 12.5C24 18.5 20.5 23.5 16 27Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 14.5C13.5 13 11.5 11 10.5 8.5M16 18.5C18.8 17 21 14.8 22 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div className="font-display text-xl font-bold tracking-tight text-[#0b1510] dark:text-[#f7faf8] mb-1">
              HERBALORA
            </div>
            <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#0d7a4e] dark:text-[#5ce0a8] mb-4">
              {isEn ? "Botanical Export" : "تصدير نباتي"}
            </div>

            {/* Sleek Shimmer Bar */}
            <div className="w-36 h-1.5 rounded-full bg-[#e9f0ec] dark:bg-[#1b2c24] overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                className="w-1/2 h-full rounded-full bg-gradient-to-r from-[#0d7a4e] via-[#5ce0a8] to-[#0d7a4e]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp } from "@/src/shared/animations";
import { useLanguage } from "@/src/shared/i18n/language-provider";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonialKeys = [
  { textKey: "home.testimonials.1", authorKey: "home.testimonials.1.author", roleKey: "home.testimonials.1.role" },
  { textKey: "home.testimonials.2", authorKey: "home.testimonials.2.author", roleKey: "home.testimonials.2.role" },
  { textKey: "home.testimonials.3", authorKey: "home.testimonials.3.author", roleKey: "home.testimonials.3.role" },
];

export function TestimonialsSection() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((p) => (p + 1) % testimonialKeys.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonialKeys.length) % testimonialKeys.length);

  return (
    <section className="py-20 lg:py-28 bg-surface-alt dark:bg-dark-surface border-t border-outline-variant/40 dark:border-dark-outline-variant/50 relative overflow-hidden">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-12"
        >
          <span className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full glass-pill text-accent text-[11px] font-bold tracking-[0.18em] uppercase mb-4">
            <Star className="w-3.5 h-3.5 fill-current" />
            {isEn ? "Global Client Feedback" : "آراء شركائنا"}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary dark:text-dark-foreground mb-4">
            {t("home.testimonials.title")}
          </h2>
          <p className="text-muted-foreground dark:text-dark-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t("home.testimonials.subtitle")}
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl glass-panel p-8 sm:p-12 text-center"
            >
              <Quote className="w-9 h-9 text-accent/35 mx-auto mb-5" />
              <p className="font-display text-lg sm:text-xl md:text-2xl text-foreground dark:text-dark-foreground leading-relaxed mb-8 italic max-w-2xl mx-auto">
                &ldquo;{t(testimonialKeys[current].textKey)}&rdquo;
              </p>
              <div className="pt-5 border-t border-outline-variant/40 dark:border-dark-outline-variant/50 max-w-xs mx-auto">
                <p className="font-semibold text-primary dark:text-dark-foreground">
                  {t(testimonialKeys[current].authorKey)}
                </p>
                <p className="text-xs text-muted-foreground dark:text-dark-muted-foreground mt-1 uppercase tracking-wider">
                  {t(testimonialKeys[current].roleKey)}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="hidden sm:flex absolute start-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 w-10 h-10 rounded-full glass-pill items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonial"
            className="hidden sm:flex absolute end-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 w-10 h-10 rounded-full glass-pill items-center justify-center text-muted-foreground hover:text-accent hover:border-accent/50 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mt-7">
          {testimonialKeys.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === current ? "w-8 bg-accent" : "w-2 bg-outline-variant/50 hover:bg-outline-variant"
              }`}
              aria-label={`Testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

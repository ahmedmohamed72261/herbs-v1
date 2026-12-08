"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp } from "@/src/shared/animations";
import { useLanguage } from "@/src/shared/i18n/language-provider";
import { Button } from "@/src/shared/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section className="py-16 lg:py-24 bg-background dark:bg-dark-background relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative rounded-[32px] glass-bento p-8 sm:p-12 lg:p-16 overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-accent/15 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-primary/10 dark:bg-dark-primary/15 blur-[90px]" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl text-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill mb-5">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-[11px] font-bold tracking-[0.18em] text-accent uppercase">
                  {isEn ? "Global Export Desk" : "فريق التصدير العالمي"}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary dark:text-dark-foreground mb-4 leading-[1.1]">
                {t("home.cta.title")}
              </h2>
              <p className="text-muted-foreground dark:text-dark-muted-foreground max-w-xl leading-relaxed text-base sm:text-lg">
                {t("home.cta.subtitle")}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 shrink-0">
              <Link href="/contact">
                <Button variant="accent" size="lg" className="w-full sm:w-auto gap-2">
                  <span>{t("home.cta.btn")}</span>
                  <ArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
                </Button>
              </Link>
              <Link href="/products">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  {t("home.cta.btn2")}
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

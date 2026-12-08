"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/src/shared/animations";
import { useLanguage } from "@/src/shared/i18n/language-provider";
import { ShieldCheck, TreeDeciduous, Globe, FileCheck } from "lucide-react";

const reasons = [
  { icon: ShieldCheck, key: "home.why.quality", descKey: "home.why.quality.desc" },
  { icon: TreeDeciduous, key: "home.why.trace", descKey: "home.why.trace.desc" },
  { icon: Globe, key: "home.why.export", descKey: "home.why.export.desc" },
  { icon: FileCheck, key: "home.why.cert", descKey: "home.why.cert.desc" },
];

export function WhyUsSection() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section className="py-20 lg:py-28 bg-surface-alt dark:bg-dark-surface border-y border-outline-variant/40 dark:border-dark-outline-variant/50 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-accent/10 blur-[110px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full glass-pill text-accent text-[11px] font-bold tracking-[0.18em] uppercase mb-4">
            <ShieldCheck className="w-3.5 h-3.5" />
            {isEn ? "Quality & Compliance" : "الجودة والاعتماد"}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary dark:text-dark-foreground mb-4">
            {t("home.why.title")}
          </h2>
          <p className="text-muted-foreground dark:text-dark-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t("home.why.subtitle")}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {reasons.map((reason, idx) => (
            <motion.div
              key={reason.key}
              variants={fadeUp}
              className="relative p-7 rounded-3xl glass-bento hover:-translate-y-1.5 group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-13 h-13 rounded-2xl bg-accent/12 border border-accent/25 flex items-center justify-center group-hover:bg-accent group-hover:text-white text-accent transition-colors duration-300">
                  <reason.icon className="w-6 h-6" />
                </div>
                <span className="font-display text-2xl font-bold text-outline-variant/60 dark:text-dark-outline-variant">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-primary dark:text-dark-foreground mb-2.5">
                {t(reason.key)}
              </h3>
              <p className="text-sm text-muted-foreground dark:text-dark-muted-foreground leading-relaxed">
                {t(reason.descKey)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

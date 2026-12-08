"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/src/shared/animations";
import { useLanguage } from "@/src/shared/i18n/language-provider";
import { Search, Settings, TestTube, Package, Layers } from "lucide-react";

const steps = [
  { icon: Search, key: "home.process.step1", descKey: "home.process.step1.desc", step: "01" },
  { icon: Settings, key: "home.process.step2", descKey: "home.process.step2.desc", step: "02" },
  { icon: TestTube, key: "home.process.step3", descKey: "home.process.step3.desc", step: "03" },
  { icon: Package, key: "home.process.step4", descKey: "home.process.step4.desc", step: "04" },
];

export function ProcessSection() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section className="py-20 lg:py-28 bg-background dark:bg-dark-background botanical-mesh relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full glass-pill text-accent text-[11px] font-bold tracking-[0.18em] uppercase mb-4">
            <Layers className="w-3.5 h-3.5" />
            {isEn ? "Farm-to-Port Workflow" : "رحلة التوريد المتكاملة"}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary dark:text-dark-foreground mb-4">
            {t("home.process.title")}
          </h2>
          <p className="text-muted-foreground dark:text-dark-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t("home.process.subtitle")}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {steps.map((step) => (
            <motion.div key={step.step} variants={fadeUp} className="relative">
              <div className="rounded-3xl glass-bento p-7 h-full hover:-translate-y-1.5 group relative overflow-hidden">
                <span className="font-display text-5xl font-bold text-accent/15 dark:text-accent/20 absolute top-4 end-5 leading-none select-none">
                  {step.step}
                </span>
                <div className="w-13 h-13 rounded-2xl bg-accent/12 border border-accent/25 flex items-center justify-center mb-5 text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300 relative z-10">
                  <step.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-primary dark:text-dark-foreground mb-2.5 relative z-10">
                  {t(step.key)}
                </h3>
                <p className="text-sm text-muted-foreground dark:text-dark-muted-foreground leading-relaxed relative z-10">
                  {t(step.descKey)}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

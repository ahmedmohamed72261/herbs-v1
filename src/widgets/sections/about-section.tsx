"use client";

import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/src/shared/animations";
import { useLanguage } from "@/src/shared/i18n/language-provider";
import { Leaf, Award, ShieldCheck, Truck } from "lucide-react";

const stats = [
  { icon: Leaf, value: "12+", key: "home.stats.projects" },
  { icon: Award, value: "20+", key: "home.stats.years" },
  { icon: ShieldCheck, value: "150+", key: "home.stats.clients" },
  { icon: Truck, value: "500+", key: "home.stats.shipments" },
];

export function AboutSection() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";

  return (
    <section className="relative bg-surface-alt dark:bg-dark-surface border-y border-outline-variant/40 dark:border-dark-outline-variant/50 overflow-hidden">
      {/* Continuous Botanical Origin Ticker */}
      <div className="py-3.5 border-b border-outline-variant/35 dark:border-dark-outline-variant/45 overflow-hidden select-none">
        <div className="animate-botanical-marquee flex items-center gap-8 text-[11px] font-bold tracking-[0.22em] uppercase text-muted-foreground dark:text-dark-muted-foreground">
          {[
            isEn ? "OCIMUM BASILICUM • FAYOUM" : "ريحان مصري • الفيوم",
            isEn ? "FOENICULUM VULGARE • MINYA" : "شمر عضوي • المنيا",
            isEn ? "CORIANDRUM SATIVUM • BENI SUEF" : "كزبرة ذهبية • بني سويف",
            isEn ? "ORIGANUM MAJORANA • UPPER EGYPT" : "بردقوش فاخر • صعيد مصر",
            isEn ? "NIGELLA SATIVA • SIWA OASIS" : "حبة البركة • واحة سيوة",
            isEn ? "OCIMUM BASILICUM • FAYOUM" : "ريحان مصري • الفيوم",
            isEn ? "FOENICULUM VULGARE • MINYA" : "شمر عضوي • المنيا",
            isEn ? "CORIANDRUM SATIVUM • BENI SUEF" : "كزبرة ذهبية • بني سويف",
            isEn ? "ORIGANUM MAJORANA • UPPER EGYPT" : "بردقوش فاخر • صعيد مصر",
          ].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 shrink-0">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <motion.div variants={fadeUp} className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full glass-pill text-accent text-[11px] font-bold tracking-[0.18em] uppercase mb-4">
              <Leaf className="w-3.5 h-3.5" />
              {t("home.about.title")}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-primary dark:text-dark-foreground mb-4 leading-[1.15]">
              {t("home.about.subtitle")}
            </h2>
            <p className="text-muted-foreground dark:text-dark-muted-foreground text-base leading-relaxed mb-3">
              {t("home.about.p1")}
            </p>
            <p className="text-muted-foreground dark:text-dark-muted-foreground text-base leading-relaxed">
              {t("home.about.p2")}
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="lg:col-span-6 grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.key}
                className="relative rounded-2xl glass-bento p-6 text-center group hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-10 h-10 rounded-xl bg-accent/12 border border-accent/25 flex items-center justify-center mx-auto mb-3 text-accent">
                  <stat.icon className="w-5 h-5" />
                </div>
                <span className="block font-display text-3xl font-bold text-primary dark:text-dark-foreground mb-1">
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-muted-foreground dark:text-dark-muted-foreground uppercase tracking-wider">
                  {t(stat.key)}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

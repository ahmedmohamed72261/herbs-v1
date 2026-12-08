"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/src/shared/i18n/language-provider";
import { ArrowRight, Compass, Check } from "lucide-react";

type CharacterKey = "all" | "floral" | "cooling" | "earthy" | "citrus";

interface WheelSlice {
  id: string;
  character: Exclude<CharacterKey, "all">;
  startDeg: number;
  endDeg: number;
  label: string;
  labelAr: string;
  image: string;
  specimenNo: string;
  title: string;
  titleAr: string;
  latin: string;
  terroir: string;
  terroirAr: string;
  profile: string;
  profileAr: string;
  specimenImg: string;
}

const WHEEL_SLICES: WheelSlice[] = [
  {
    id: "chamomile",
    character: "floral",
    startDeg: -150,
    endDeg: -90,
    label: "FLORAL • Chamomile",
    labelAr: "زهري • بابونج",
    image: "/hero/chamomile-wheel.jpg",
    specimenNo: "08",
    title: "WILD CHAMOMILE",
    titleAr: "بابونج بري",
    latin: "Matricaria recutita",
    terroir: "Fayoum Oasis",
    terroirAr: "واحة الفيوم",
    profile: "Honeyed • Floral",
    profileAr: "عسلي • زهري",
    specimenImg: "/hero/specimen-chamomile.jpg",
  },
  {
    id: "peppermint",
    character: "cooling",
    startDeg: -90,
    endDeg: -30,
    label: "COOLING • Peppermint",
    labelAr: "منعش • نعناع",
    image: "/hero/specimen-peppermint.jpg",
    specimenNo: "14",
    title: "PEPPERMINT",
    titleAr: "نعناع فلفلي",
    latin: "Mentha piperita",
    terroir: "Nile Delta",
    terroirAr: "دلتا النيل",
    profile: "Menthol • Cooling",
    profileAr: "منثول • منعش",
    specimenImg: "/hero/specimen-peppermint.jpg",
  },
  {
    id: "rosemary",
    character: "earthy",
    startDeg: -30,
    endDeg: 30,
    label: "EARTHY • Rosemary",
    labelAr: "ترابي • إكليل الجبل",
    image: "/product/Dill-tips.jpg",
    specimenNo: "19",
    title: "ROSEMARY LEAF",
    titleAr: "إكليل الجبل",
    latin: "Salvia rosmarinus",
    terroir: "Siwa Highlands",
    terroirAr: "مرتفعات سيوة",
    profile: "Woody • Piney",
    profileAr: "خشبي • عطري",
    specimenImg: "/product/Dill-tips.jpg",
  },
  {
    id: "marjoram",
    character: "floral",
    startDeg: 30,
    endDeg: 90,
    label: "SOOTHING • Marjoram",
    labelAr: "مهدئ • بردقوش",
    image: "/product/Marjoram.jpg",
    specimenNo: "22",
    title: "SWEET MARJORAM",
    titleAr: "بردقوش مصري",
    latin: "Origanum majorana",
    terroir: "Minya Valley",
    terroirAr: "وادي المنيا",
    profile: "Warm • Herbaceous",
    profileAr: "دافئ • عشبي",
    specimenImg: "/product/Marjoram.jpg",
  },
  {
    id: "lemongrass",
    character: "citrus",
    startDeg: 90,
    endDeg: 150,
    label: "CITRUS • Lemon Grass",
    labelAr: "حمضي • حشيشة الليمون",
    image: "/product/Lemon-grass.jpg",
    specimenNo: "27",
    title: "LEMON GRASS",
    titleAr: "حشيشة الليمون",
    latin: "Cymbopogon citratus",
    terroir: "Upper Egypt",
    terroirAr: "صعيد مصر",
    profile: "Zesty • Bright",
    profileAr: "منعش • حمضي",
    specimenImg: "/product/Lemon-grass.jpg",
  },
  {
    id: "basil",
    character: "earthy",
    startDeg: 150,
    endDeg: 210,
    label: "HERBAL • Sweet Basil",
    labelAr: "عشبي • ريحان",
    image: "/product/BASIL.jpg",
    specimenNo: "31",
    title: "EGYPTIAN BASIL",
    titleAr: "ريحان مصري",
    latin: "Ocimum basilicum",
    terroir: "Beni Suef",
    terroirAr: "بني سويف",
    profile: "Sweet • Anise",
    profileAr: "حلو • يانسوني",
    specimenImg: "/product/BASIL.jpg",
  },
];

const CHARACTER_FILTERS: { key: CharacterKey; en: string; ar: string }[] = [
  { key: "all", en: "All Profiles", ar: "جميع الروائح" },
  { key: "floral", en: "Floral & Calming", ar: "زهري ومهدئ" },
  { key: "cooling", en: "Cooling & Minty", ar: "منعش ونعناعي" },
  { key: "earthy", en: "Earthy & Woody", ar: "ترابي وخشبي" },
  { key: "citrus", en: "Citrus & Bright", ar: "حمضي ومشرق" },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createWedgePath(cx: number, cy: number, rInner: number, rOuter: number, startDeg: number, endDeg: number) {
  const p1 = polarToCartesian(cx, cy, rOuter, startDeg);
  const p2 = polarToCartesian(cx, cy, rOuter, endDeg);
  const p3 = polarToCartesian(cx, cy, rInner, endDeg);
  const p4 = polarToCartesian(cx, cy, rInner, startDeg);
  return `M ${p1.x} ${p1.y} A ${rOuter} ${rOuter} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${rInner} ${rInner} 0 0 0 ${p4.x} ${p4.y} Z`;
}

function createRimArcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number, reverse = false) {
  const p1 = polarToCartesian(cx, cy, r, startDeg);
  const p2 = polarToCartesian(cx, cy, r, endDeg);
  if (reverse) {
    return `M ${p2.x} ${p2.y} A ${r} ${r} 0 0 0 ${p1.x} ${p1.y}`;
  }
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 0 1 ${p2.x} ${p2.y}`;
}

export function Hero() {
  const { lang, dir } = useLanguage();
  const isEn = lang === "en";
  const [selectedChar, setSelectedChar] = useState<CharacterKey>("all");
  const [focusedSliceId, setFocusedSliceId] = useState<string | null>(null);

  const primaryCardSlice =
    WHEEL_SLICES.find((s) => s.id === focusedSliceId) ||
    (selectedChar !== "all" ? WHEEL_SLICES.find((s) => s.character === selectedChar) : null) ||
    WHEEL_SLICES[0];

  const secondaryCardSlice =
    selectedChar === "cooling"
      ? WHEEL_SLICES[0]
      : WHEEL_SLICES[1];

  return (
    <section className="relative bg-background dark:bg-dark-background botanical-mesh overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24">
      {/* Subtle atmospheric radial orbs */}
      <div className="pointer-events-none absolute -top-24 -start-24 w-[420px] h-[420px] rounded-full bg-accent/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 -end-24 w-[380px] h-[380px] rounded-full bg-primary/8 dark:bg-dark-primary/10 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Sensory Archive Copy, CTAs, Character Filter & Trust */}
          <div className="lg:col-span-6 text-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 mb-5 px-3.5 py-1.5 rounded-full glass-pill text-[#0d7a4e] dark:text-[#5ce0a8] text-[11px] font-bold tracking-[0.16em] uppercase"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>
                {isEn
                  ? "• THE SENSORY ARCHIVE • 100% PURE BOTANICALS •"
                  : "• الأرشيف العطري • نباتات طبيعية ١٠٠٪ •"}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-display text-[40px] sm:text-[50px] lg:text-[58px] font-bold text-primary dark:text-dark-foreground leading-[1.08] tracking-tight mb-5"
            >
              {isEn ? "Explore Herbs by" : "استكشف الأعشاب حسب"}
              <br />
              <span className="italic font-normal text-[#0d7a4e] dark:text-[#5ce0a8]">
                {isEn ? "Sensory Profile & Terroir" : "الطابع العطري والمنشأ الأصيل"}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="text-muted-foreground dark:text-dark-muted-foreground text-[16px] sm:text-[17px] leading-[1.7] max-w-lg mb-8"
            >
              {isEn
                ? "Discover whole-leaf herbs, blossoms, and wildcrafted botanicals sorted by natural aroma, therapeutic properties, and native Egyptian regional origin."
                : "اكتشف الأعشاب الكاملة والأزهار والنباتات البرية المصنفة حسب الرائحة الطبيعية والخصائص العلاجية والمنشأ المصري الأصيل."}
            </motion.p>

            {/* Dual Pill Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 mb-9"
            >
              <Link
                href="/products"
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-accent hover:bg-[#095e3b] dark:bg-[#18a86b] dark:hover:bg-[#138c59] text-white font-semibold text-[13.5px] tracking-wide shadow-lg shadow-accent/25 hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto"
              >
                <span>{isEn ? "Explore Aroma Wheel" : "استكشف عجلة الروائح"}</span>
                <ArrowRight className={`w-4 h-4 transition-transform ${dir === "rtl" ? "rotate-180 group-hover:-translate-x-1" : "group-hover:translate-x-1"}`} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl border border-outline-variant dark:border-dark-outline-variant bg-surface/80 dark:bg-dark-surface/80 backdrop-blur-md text-primary dark:text-dark-foreground font-semibold text-[13.5px] tracking-wide hover:border-accent hover:text-accent dark:hover:border-[#5ce0a8] dark:hover:text-[#5ce0a8] transition-all duration-300 w-full sm:w-auto"
              >
                {isEn ? "Request Wholesale Catalog" : "طلب كتالوج الجملة"}
              </Link>
            </motion.div>

            {/* Interactive Filter by Character */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="border-t border-outline-variant/55 dark:border-dark-outline-variant/60 pt-5 mb-6 max-w-xl"
            >
              <div className="text-[12px] font-semibold text-foreground/80 dark:text-dark-foreground/85 mb-3">
                {isEn ? "Filter by Character:" : "تصفية حسب الطابع:"}
              </div>
              <div className="flex flex-wrap gap-2">
                {CHARACTER_FILTERS.map((f) => {
                  const active = selectedChar === f.key;
                  return (
                    <button
                      key={f.key}
                      onClick={() => {
                        setSelectedChar(f.key);
                        setFocusedSliceId(null);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-semibold transition-all duration-250 cursor-pointer ${
                        active
                          ? "bg-primary dark:bg-accent text-white shadow-sm"
                          : "glass-pill text-muted-foreground dark:text-dark-muted-foreground hover:border-accent/60 hover:text-accent"
                      }`}
                    >
                      {isEn ? f.en : f.ar}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Bottom 3-Checkmark Verification Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted-foreground dark:text-dark-muted-foreground font-medium"
            >
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-accent" />
                {isEn ? "100% Traceable Terroir" : "منشأ قابل للتتبع ١٠٠٪"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-accent" />
                {isEn ? "Traditional Shade-Dried" : "تجفيف تقليدي بالظل"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-accent" />
                {isEn ? "99.8% Certified Purity" : "نقاء معتمد ٩٩.٨٪"}
              </span>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Botanical Sensory Compass Wheel & Floating Specimen Cards */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto w-full max-w-[540px] md:py-6">
              {/* Central Botanical Compass Wheel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="relative mx-auto w-[320px] sm:w-[430px] lg:w-[460px] aspect-square"
              >
                <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-2xl select-none">
                  <defs>
                    <radialGradient id="wheelBrassRim" cx="50%" cy="50%" r="50%">
                      <stop offset="82%" stopColor="#efeae0" />
                      <stop offset="94%" stopColor="#d2c3a4" />
                      <stop offset="100%" stopColor="#9c7e47" />
                    </radialGradient>
                    <radialGradient id="centerCompassGrad" cx="40%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#e5c886" />
                      <stop offset="65%" stopColor="#b9934c" />
                      <stop offset="100%" stopColor="#89692d" />
                    </radialGradient>
                    {WHEEL_SLICES.map((slice) => {
                      const midDeg = (slice.startDeg + slice.endDeg) / 2;
                      const isBottomHalf = midDeg > 20 && midDeg < 160;
                      return (
                        <React.Fragment key={slice.id}>
                          <clipPath id={`clip-${slice.id}`}>
                            <path d={createWedgePath(250, 250, 56, 198, slice.startDeg, slice.endDeg)} />
                          </clipPath>
                          <path
                            id={`rim-arc-${slice.id}`}
                            d={createRimArcPath(250, 250, isBottomHalf ? 223 : 215, slice.startDeg + 4, slice.endDeg - 4, isBottomHalf)}
                          />
                        </React.Fragment>
                      );
                    })}
                    <path id="compassRingText" d="M 250, 250 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" />
                  </defs>

                  {/* Outer Brass & Linen Plate */}
                  <circle cx="250" cy="250" r="242" fill="url(#wheelBrassRim)" stroke="#8b6f39" strokeWidth="2.5" />
                  <circle cx="250" cy="250" r="234" fill="none" stroke="#a68a52" strokeWidth="1" strokeOpacity="0.6" />
                  <circle cx="250" cy="250" r="203" className="fill-[#f5f0e6] dark:fill-[#16211c]" stroke="#b59b67" strokeWidth="1.5" />

                  {/* 6 Interactive Botanical Wedge Compartments */}
                  {WHEEL_SLICES.map((slice) => {
                    const midDeg = (slice.startDeg + slice.endDeg) / 2;
                    const midPt = polarToCartesian(250, 250, 134, midDeg);
                    const isHighlighted =
                      focusedSliceId === slice.id ||
                      (selectedChar !== "all" && slice.character === selectedChar);
                    const isDimmed =
                      (focusedSliceId && focusedSliceId !== slice.id) ||
                      (selectedChar !== "all" && slice.character !== selectedChar);

                    return (
                      <g
                        key={slice.id}
                        onClick={() => setFocusedSliceId(slice.id)}
                        className="cursor-pointer transition-opacity duration-300"
                        style={{ opacity: isDimmed ? 0.38 : 1 }}
                      >
                        <g clipPath={`url(#clip-${slice.id})`}>
                          <image
                            href={slice.image}
                            x={midPt.x - 240}
                            y={midPt.y - 240}
                            width="480"
                            height="480"
                            preserveAspectRatio="xMidYMid slice"
                          />
                        </g>
                        <path
                          d={createWedgePath(250, 250, 56, 198, slice.startDeg, slice.endDeg)}
                          fill="none"
                          stroke={isHighlighted ? "#c7632b" : "#b59b67"}
                          strokeWidth={isHighlighted ? "3.5" : "1.8"}
                        />
                        <text
                          className={`text-[10.5px] font-bold tracking-[0.06em] ${
                            isHighlighted ? "fill-[#c7632b]" : "fill-[#2c2a24]"
                          }`}
                        >
                          <textPath href={`#rim-arc-${slice.id}`} startOffset="50%" textAnchor="middle">
                            {isEn ? slice.label : slice.labelAr}
                          </textPath>
                        </text>
                      </g>
                    );
                  })}

                  {/* 6 Uniform Parallel Tray Divider Walls + Rim Spoke Lines */}
                  {[-150, -90, -30, 30, 90, 150].map((deg) => {
                    const inner = polarToCartesian(250, 250, 54, deg);
                    const wallEnd = polarToCartesian(250, 250, 202, deg);
                    const rimEnd = polarToCartesian(250, 250, 234, deg);
                    return (
                      <g key={deg} className="pointer-events-none">
                        <line x1={inner.x} y1={inner.y} x2={wallEnd.x} y2={wallEnd.y} stroke="#2a2112" strokeWidth="12" strokeOpacity="0.22" />
                        <line x1={inner.x} y1={inner.y} x2={wallEnd.x} y2={wallEnd.y} stroke="#b59b67" strokeWidth="9.5" />
                        <line x1={inner.x} y1={inner.y} x2={wallEnd.x} y2={wallEnd.y} className="stroke-[#f4f7f5] dark:stroke-[#14221b]" strokeWidth="6.5" />
                        <line x1={wallEnd.x} y1={wallEnd.y} x2={rimEnd.x} y2={rimEnd.y} stroke="#a68a52" strokeWidth="1.3" strokeOpacity="0.7" />
                      </g>
                    );
                  })}

                  {/* Inner Bowl Lip Ring */}
                  <circle cx="250" cy="250" r="199" fill="none" stroke="#b59b67" strokeWidth="2.5" />

                  {/* Central Brass Botanical Compass Medallion */}
                  <circle cx="250" cy="250" r="54" fill="url(#centerCompassGrad)" stroke="#5c461a" strokeWidth="2" />
                  <circle cx="250" cy="250" r="48" fill="none" stroke="#f5e1ae" strokeWidth="1" strokeOpacity="0.55" />
                  <text className="fill-[#291f0b] text-[6.7px] font-bold uppercase tracking-[0.18em]">
                    <textPath href="#compassRingText" startOffset="0%">
                      BOTANICAL COMPASS • SUN-DRIED ORIGIN •
                    </textPath>
                  </text>
                  <circle cx="250" cy="250" r="20" fill="#d9b76c" stroke="#6b5220" strokeWidth="1.5" />
                  <polygon points="250,234 254,246 266,250 254,254 250,266 246,254 234,250 246,246" fill="#4f3b14" />
                  <circle cx="250" cy="250" r="3.8" fill="#f7e2aa" />
                </svg>
              </motion.div>

              {/* Floating Specimen Cards (2-col on mobile, compact portrait outside wheel on md+) */}
              <div className="grid grid-cols-2 gap-3 mt-5 md:mt-0 md:block">
                {/* Top-Right Specimen Card */}
                <motion.div
                  key={primaryCardSlice.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45 }}
                  className="md:absolute md:-top-2 md:-end-4 lg:-end-6 md:w-[162px] z-20 rounded-xl p-2 bg-white/95 dark:bg-[#14221b]/95 backdrop-blur-xl border border-outline-variant dark:border-dark-outline-variant shadow-xl text-start"
                >
                  <div className="rounded-lg overflow-hidden aspect-square mb-2 bg-[#f2ede2]">
                    <img
                      src={primaryCardSlice.specimenImg}
                      alt={primaryCardSlice.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-0.5">
                    <div className="text-[8.5px] font-bold tracking-[0.06em] uppercase text-primary dark:text-dark-foreground leading-tight">
                      {isEn
                        ? `SPECIMEN N° ${primaryCardSlice.specimenNo} • ${primaryCardSlice.title}`
                        : `عينة ${primaryCardSlice.specimenNo} • ${primaryCardSlice.titleAr}`}
                    </div>
                    <div className="text-[9.5px] italic text-muted-foreground dark:text-dark-muted-foreground truncate mt-0.5">
                      {primaryCardSlice.latin}
                    </div>
                    <div className="text-[9px] text-muted-foreground dark:text-dark-muted-foreground mt-0.5 truncate">
                      {isEn ? `Terroir: ${primaryCardSlice.terroir}` : `المنشأ: ${primaryCardSlice.terroirAr}`}
                    </div>
                    <span className="inline-block mt-1.5 px-1.5 py-0.5 rounded text-[8.5px] font-semibold bg-surface-dim/85 dark:bg-dark-surface-alt text-primary dark:text-dark-foreground border border-outline-variant/45">
                      {isEn ? `Profile: ${primaryCardSlice.profile}` : `الطابع: ${primaryCardSlice.profileAr}`}
                    </span>
                  </div>
                </motion.div>

                {/* Bottom-Left Specimen Card */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.15 }}
                  className="md:absolute md:-bottom-2 md:-start-4 lg:-start-6 md:w-[162px] z-20 rounded-xl p-2 bg-white/95 dark:bg-[#14221b]/95 backdrop-blur-xl border border-outline-variant dark:border-dark-outline-variant shadow-xl text-start"
                >
                  <div className="rounded-lg overflow-hidden aspect-square mb-2 bg-[#f2ede2]">
                    <img
                      src={secondaryCardSlice.specimenImg}
                      alt={secondaryCardSlice.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-0.5">
                    <div className="text-[8.5px] font-bold tracking-[0.06em] uppercase text-primary dark:text-dark-foreground leading-tight">
                      {isEn
                        ? `SPECIMEN N° ${secondaryCardSlice.specimenNo} • ${secondaryCardSlice.title}`
                        : `عينة ${secondaryCardSlice.specimenNo} • ${secondaryCardSlice.titleAr}`}
                    </div>
                    <div className="text-[9.5px] italic text-muted-foreground dark:text-dark-muted-foreground truncate mt-0.5">
                      {secondaryCardSlice.latin}
                    </div>
                    <div className="text-[9px] text-muted-foreground dark:text-dark-muted-foreground mt-0.5 truncate">
                      {isEn ? `Terroir: ${secondaryCardSlice.terroir}` : `المنشأ: ${secondaryCardSlice.terroirAr}`}
                    </div>
                    <span className="inline-block mt-1.5 px-1.5 py-0.5 rounded text-[8.5px] font-semibold bg-surface-dim/85 dark:bg-dark-surface-alt text-primary dark:text-dark-foreground border border-outline-variant/45">
                      {isEn ? `Profile: ${secondaryCardSlice.profile}` : `الطابع: ${secondaryCardSlice.profileAr}`}
                    </span>
                  </div>
                </motion.div>
              </div>

              {/* Circular Traceable Origin Ink Seal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.35 }}
                className="hidden md:flex absolute -bottom-3 start-44 z-30 w-24 h-24 rounded-full bg-white/95 dark:bg-[#14221b]/95 backdrop-blur-md border-2 border-[#0d7a4e]/55 dark:border-[#5ce0a8]/55 shadow-lg items-center justify-center"
              >
                <svg viewBox="0 0 100 100" className="w-[88px] h-[88px] animate-[spin_30s_linear_infinite]">
                  <defs>
                    <path id="herbariumSeal" d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
                  </defs>
                  <text className="fill-[#0d7a4e] dark:fill-[#5ce0a8] text-[7.8px] font-bold uppercase tracking-[0.16em]">
                    <textPath href="#herbariumSeal" startOffset="0%">
                      100% TRACEABLE ORIGIN • LAB TESTED •
                    </textPath>
                  </text>
                </svg>
                <span className="text-[8px] font-bold text-[#0d7a4e] dark:text-[#5ce0a8] uppercase tracking-wider text-center leading-tight absolute">
                  CERTIFIED
                  <br />
                  ORGANIC
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

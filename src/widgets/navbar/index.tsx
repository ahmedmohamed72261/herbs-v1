"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/src/shared/i18n/language-provider";
import { useThemeStore } from "@/src/shared/store/theme-store";
import { BrandLogo } from "@/src/shared/ui/brand-logo";
import { Menu, X, Sun, Moon, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", key: "nav.home", fallbackEn: "Home", fallbackAr: "الرئيسية" },
  { href: "/products", key: "nav.products", fallbackEn: "Products", fallbackAr: "المنتجات" },
  { href: "/categories", key: "nav.categories", fallbackEn: "Categories", fallbackAr: "الفئات" },
  { href: "/certificates", key: "nav.certificates", fallbackEn: "Certificates", fallbackAr: "الشهادات" },
  { href: "/team", key: "nav.team", fallbackEn: "Team", fallbackAr: "الفريق" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { t, lang, setLang } = useLanguage();
  const { theme, toggleTheme } = useThemeStore();
  const isEn = lang === "en";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const getLabel = (key: string, en: string, ar: string) => {
    const val = t(key);
    return val === key ? (isEn ? en : ar) : val;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-surface/92 dark:bg-dark-background/92 backdrop-blur-xl border-outline-variant/65 dark:border-dark-outline-variant/60 shadow-sm"
          : "bg-surface/75 dark:bg-dark-background/75 backdrop-blur-lg border-outline-variant/40 dark:border-dark-outline-variant/40"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between gap-4 transition-all duration-300 ${scrolled ? "h-16" : "h-[72px]"}`}>
          {/* Brand Logo */}
          <Link href="/" className="shrink-0 group">
            <BrandLogo subtitle={isEn ? "BOTANICAL EXPORT" : "تصدير نباتي"} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const active = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 rounded-xl whitespace-nowrap ${
                    active
                      ? "text-accent font-semibold"
                      : "text-foreground/75 dark:text-dark-foreground/80 hover:text-foreground dark:hover:text-dark-foreground hover:bg-surface-dim/50 dark:hover:bg-dark-surface-alt/60"
                  }`}
                >
                  {getLabel(link.key, link.fallbackEn, link.fallbackAr)}
                  {active && (
                    <span className="absolute bottom-0.5 inset-x-3.5 h-[2px] rounded-full bg-accent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions: Lang + Theme + CTA */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setLang(isEn ? "ar" : "en")}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant/60 dark:border-dark-outline-variant/60 bg-surface/80 dark:bg-dark-surface/80 text-foreground/80 dark:text-dark-foreground/85 hover:border-accent hover:text-accent transition-colors text-[11px] font-bold cursor-pointer"
              aria-label="Toggle language"
              title="Toggle language"
            >
              {isEn ? "AR" : "EN"}
            </button>

            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant/60 dark:border-dark-outline-variant/60 bg-surface/80 dark:bg-dark-surface/80 text-foreground/80 dark:text-dark-foreground/85 hover:border-accent hover:text-accent transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
              title="Toggle theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <Link
              href="/contact"
              className="ms-1 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-accent hover:bg-[#095e3b] dark:bg-[#18a86b] dark:hover:bg-[#138c59] text-white text-[12.5px] font-semibold tracking-wide shadow-md shadow-accent/20 transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>{t("nav.inquire")}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${isEn ? "" : "rotate-180"}`} />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-1.5">
            <button
              onClick={() => setLang(isEn ? "ar" : "en")}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-outline-variant/50 dark:border-dark-outline-variant/60 text-[11px] font-bold text-foreground dark:text-dark-foreground"
              aria-label="Toggle language"
            >
              {isEn ? "AR" : "EN"}
            </button>
            <button
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-outline-variant/50 dark:border-dark-outline-variant/60 text-foreground dark:text-dark-foreground"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-foreground dark:text-dark-foreground rounded-lg hover:bg-surface-dim/50 dark:hover:bg-dark-surface-alt"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-outline-variant/40 dark:border-dark-outline-variant/50 bg-surface/95 dark:bg-dark-background/95 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 text-sm font-medium rounded-xl transition-colors ${
                      active
                        ? "bg-accent/12 text-accent font-semibold"
                        : "text-foreground/80 dark:text-dark-foreground/80 hover:text-accent hover:bg-accent/5"
                    }`}
                  >
                    {getLabel(link.key, link.fallbackEn, link.fallbackAr)}
                  </Link>
                );
              })}
              <div className="pt-3 border-t border-outline-variant/35 dark:border-dark-outline-variant/45">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-accent text-white text-sm font-semibold shadow-md"
                >
                  <span>{t("nav.inquire")}</span>
                  <ArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

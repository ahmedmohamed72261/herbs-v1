"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/src/shared/animations";
import { Card, CardTitle, CardImage } from "@/src/shared/ui/card";
import { Button } from "@/src/shared/ui/button";
import { useLanguage } from "@/src/shared/i18n/language-provider";
import { products } from "@/src/mock/products";
import { ArrowRight, Sparkles } from "lucide-react";

export function FeaturedProducts() {
  const { t, lang } = useLanguage();
  const isEn = lang === "en";
  const featuredProducts = products.slice(0, 4);

  return (
    <section className="py-20 lg:py-28 bg-background dark:bg-dark-background botanical-mesh relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full glass-pill text-accent text-[11px] font-bold tracking-[0.18em] uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              {isEn ? "Curated Export Lineup" : "تشكيلة التصدير المختارة"}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary dark:text-dark-foreground mb-3">
              {t("home.featured.title")}
            </h2>
            <p className="text-muted-foreground dark:text-dark-muted-foreground max-w-xl leading-relaxed">
              {t("home.featured.subtitle")}
            </p>
          </div>
          <Link href="/products" className="self-start md:self-auto">
            <Button variant="outline" size="md" className="gap-2">
              <span>{isEn ? "View All Products" : "عرض جميع المنتجات"}</span>
              <ArrowRight className={`w-4 h-4 ${isEn ? "" : "rotate-180"}`} />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {featuredProducts.map((product) => (
            <motion.div key={product.id} variants={fadeUp}>
              <Link href={`/products/${product.id}`} className="block h-full group">
                <Card className="h-full flex flex-col overflow-hidden cursor-pointer glass-bento">
                  <div className="relative overflow-hidden">
                    <CardImage src={product.image} alt={product.name} className="h-52" />
                    <span className="absolute top-3 start-3 px-3 py-1 rounded-full glass-pill text-[10px] font-bold uppercase tracking-wider text-primary dark:text-dark-foreground">
                      {product.category}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <CardTitle className="text-lg mb-2 group-hover:text-accent transition-colors">{product.name}</CardTitle>
                    <p className="text-muted-foreground dark:text-dark-muted-foreground text-xs leading-relaxed line-clamp-2 flex-1 mb-4">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-outline-variant/35 dark:border-dark-outline-variant/45">
                      <span className="text-[11px] font-bold text-accent uppercase tracking-widest">
                        {product.price}
                      </span>
                      <ArrowRight className={`w-4 h-4 text-muted-foreground group-hover:text-accent transition-transform ${isEn ? "group-hover:translate-x-1" : "rotate-180 group-hover:-translate-x-1"}`} />
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

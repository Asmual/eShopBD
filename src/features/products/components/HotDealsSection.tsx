"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import ProductCard from "./ProductCard";
import { ALL_PRODUCTS } from "@/data/products";

export default function HotDealsSection() {
  const bestSellers = useMemo(() => {
    const flashDealIds = new Set(
      ALL_PRODUCTS.filter((p) => p.isMegaDeal || p.discountPercent >= 22)
        .slice(0, 5)
        .map((p) => p.id)
    );
    const nonDuplicate = ALL_PRODUCTS.filter((p) => !flashDealIds.has(p.id));
    return (nonDuplicate.length >= 10 ? nonDuplicate : ALL_PRODUCTS).slice(0, 10);
  }, []);

  return (
    <section aria-label="Best Selling Products Showcase" className="w-full bg-brand-surface/30 py-6 sm:py-9 border-t border-border-light/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-light text-brand flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-text-main tracking-tight">
                Popular & Best Sellers
              </h2>
              <p className="text-xs text-text-muted hidden sm:block">
                Most-ordered products trusted by shoppers across Bangladesh
              </p>
            </div>
          </div>

          <Link
            href="/best-sellers"
            className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:text-brand-hover hover:gap-1.5 transition-all cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Product Cards Responsive Grid (5 columns on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {bestSellers.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={idx < 5}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

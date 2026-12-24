"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CategoryShowcaseItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  href: string;
}

const CATEGORIES_SHOWCASE: CategoryShowcaseItem[] = [
  {
    id: "cat-women",
    name: "Women",
    slug: "women",
    image: "/images/categories/category-women.jpg",
    href: "/products?category=women",
  },
  {
    id: "cat-men",
    name: "Men",
    slug: "men",
    image: "/images/categories/category-men2.jpg",
    href: "/products?category=men",
  },
  {
    id: "cat-kids",
    name: "Kids",
    slug: "kids",
    image: "/images/categories/category-kids.jpg",
    href: "/products?category=kids",
  },
  {
    id: "cat-toys",
    name: "Toys & Games",
    slug: "toys-games",
    image: "/images/all products/toys/Toys- (1).jpg",
    href: "/toys",
  },
  {
    id: "cat-electronics",
    name: "Electronics",
    slug: "electronics",
    image: "/images/categories/category-electronics.jpg",
    href: "/electronics",
  },
];

export default function ShopByCategory() {
  return (
    <section aria-label="Shop By Category Showcase" className="w-full bg-white py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Decorative Dashed Lines */}
        <div className="flex items-center justify-center gap-3 mb-5 sm:mb-7">
          <span
            className="hidden sm:inline-block w-12 md:w-16 border-t border-dashed border-text-muted/40"
            aria-hidden="true"
          />
          <h2 className="text-lg sm:text-xl font-bold text-text-main tracking-tight text-center">
            Shop By Category
          </h2>
          <span
            className="hidden sm:inline-block w-12 md:w-16 border-t border-dashed border-text-muted/40"
            aria-hidden="true"
          />
        </div>

        {/* 5 Circular Categories Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 justify-items-center max-w-5xl mx-auto">
          {CATEGORIES_SHOWCASE.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex flex-col items-center text-center focus:outline-hidden"
              aria-label={`Shop ${item.name} category`}
            >
              {/* Circular Image Container */}
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden bg-brand-surface shadow-2xs group-hover:shadow-md border-2 border-transparent group-hover:border-brand/30 transition-all duration-300">
                <Image
                  src={item.image}
                  alt={`${item.name} collection`}
                  fill
                  sizes="(max-width: 640px) 112px, (max-width: 1024px) 128px, 144px"
                  className="object-cover object-center group-hover:scale-108 transition-transform duration-300"
                />

                {/* Subtle overlay on hover */}
                <div className="absolute inset-0 bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Category Name */}
              <h3 className="mt-2.5 text-sm sm:text-base font-bold text-text-main group-hover:text-brand transition-colors">
                {item.name}
              </h3>

              {/* Shop Now CTA Button with Brand Hover */}
              <div className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-brand group-hover:text-brand-hover transition-colors">
                <span>Shop Now</span>
                <ArrowRight className="w-3 h-3 transform transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

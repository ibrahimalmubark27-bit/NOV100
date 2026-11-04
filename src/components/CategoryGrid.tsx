"use client";

import React from "react";
import Image from "next/image";

interface CategoryItem {
  id: string;
  name: string;
  nameAr: string;
  image: string;
}

interface CategoryGridProps {
  lang: "en" | "ar";
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

// Exactly matching the 5 thumbnails in the reference photo:
// 1. Hoodies: close-up collar/drawstrings
// 2. Sleepwear: close-up pajama collar/stripes
// 3. Caps: signature NOV embroidered cap
// 4. Bags: natural canvas tote bag
// 5. Accessories: silk scrunchie
const CATEGORIES: CategoryItem[] = [
  {
    id: "Hoodies",
    name: "HOODIES",
    nameAr: "هوديات",
    image: "/images/cat-hoodies.jpg",
  },
  {
    id: "Sleepwear",
    name: "SLEEPWEAR",
    nameAr: "ملابس نوم",
    image: "/images/cat-sleepwear.jpg",
  },
  {
    id: "Caps",
    name: "CAPS",
    nameAr: "قبعات",
    image: "/images/cap.jpg",
  },
  {
    id: "Bags",
    name: "BAGS",
    nameAr: "حقائب",
    image: "/images/tote.jpg",
  },
  {
    id: "Accessories",
    name: "ACCESSORIES",
    nameAr: "إكسسوارات",
    image: "/images/scrunchie.jpg",
  },
];

export default function CategoryGrid({
  lang,
  selectedCategory,
  onSelectCategory,
}: CategoryGridProps) {
  const isAr = lang === "ar";

  return (
    <section id="categories-section" className="w-full bg-[#f6f3ee] py-8 sm:py-12 border-b border-[#ece4da]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 md:gap-5">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="group cursor-pointer flex flex-col items-center"
              >
                {/* Square image frame matching the exact reference layout */}
                <div
                  className={`relative w-full aspect-square overflow-hidden bg-[#ebe4d8] border transition-all duration-300 ${
                    isSelected
                      ? "border-[#2b1810] ring-1 ring-[#2b1810] shadow-md"
                      : "border-[#dfd6c8] group-hover:border-[#b8a99a]"
                  }`}
                >
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#2b1810]/5 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Category Label */}
                <span
                  className={`mt-2.5 sm:mt-3 text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-medium transition-colors ${
                    isSelected ? "text-[#2b1810] font-bold" : "text-[#5e4b44] group-hover:text-[#2b1810]"
                  }`}
                >
                  {isAr ? cat.nameAr : cat.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

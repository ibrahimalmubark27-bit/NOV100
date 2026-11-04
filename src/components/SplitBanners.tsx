"use client";

import React from "react";
import Image from "next/image";

interface SplitBannersProps {
  lang: "en" | "ar";
  onSelectCategory: (category: string) => void;
}

export default function SplitBanners({ lang, onSelectCategory }: SplitBannersProps) {
  const isAr = lang === "ar";

  return (
    <section className="w-full bg-[#f6f3ee] py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Left Banner: Sleepwear - For slower days */}
          <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-[#e6dfd3] group">
            <Image
              src="/images/bed-linen.jpg"
              alt="Sleepwear - For slower days"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center filter brightness-[0.92] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Subtle dark gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent sm:bg-gradient-to-r sm:from-black/60 sm:via-black/25 sm:to-transparent" />

            <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end sm:justify-center items-start text-[#faf8f5]">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#e3dad0] mb-2 font-light">
                {isAr ? "ملابس النوم" : "SLEEPWEAR"}
              </span>
              <h3 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-[#faf8f5] mb-6 leading-tight">
                {isAr ? "لأيام أكثر هدوءاً." : "For slower\ndays."}
              </h3>
              <button
                onClick={() => onSelectCategory("Sleepwear")}
                className="px-6 py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.25em] border border-[#faf8f5]/80 hover:bg-[#faf8f5] hover:text-[#2b1810] text-[#faf8f5] transition duration-300 cursor-pointer backdrop-blur-[2px]"
              >
                {isAr ? "تسوق الآن" : "SHOP NOW"}
              </button>
            </div>
          </div>

          {/* Right Banner: Essentials - Elevated comfort */}
          <div className="relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden bg-[#e6dfd3] group">
            <Image
              src="/images/folded-knits.jpg"
              alt="Essentials - Elevated comfort"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center filter brightness-[0.92] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent sm:bg-gradient-to-r sm:from-black/60 sm:via-black/25 sm:to-transparent" />

            <div className="absolute inset-0 p-8 sm:p-12 flex flex-col justify-end sm:justify-center items-start text-[#faf8f5]">
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#e3dad0] mb-2 font-light">
                {isAr ? "الأساسيات" : "ESSENTIALS"}
              </span>
              <h3 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-[#faf8f5] mb-6 leading-tight">
                {isAr ? "راحة استثنائية." : "Elevated\ncomfort."}
              </h3>
              <button
                onClick={() => onSelectCategory("Essentials")}
                className="px-6 py-2.5 text-[11px] sm:text-xs uppercase tracking-[0.25em] border border-[#faf8f5]/80 hover:bg-[#faf8f5] hover:text-[#2b1810] text-[#faf8f5] transition duration-300 cursor-pointer backdrop-blur-[2px]"
              >
                {isAr ? "تسوق الآن" : "SHOP NOW"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

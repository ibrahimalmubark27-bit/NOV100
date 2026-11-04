"use client";

import React from "react";
import Image from "next/image";

interface HeroProps {
  lang: "en" | "ar";
  onShopNow: () => void;
}

export default function Hero({ lang, onShopNow }: HeroProps) {
  const isAr = lang === "ar";

  return (
    <section className="relative w-full min-h-[580px] lg:min-h-[700px] overflow-hidden bg-[#e4ded5]">
      {/* Background Hero Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="NOV AW Collection - Comfort for every you"
          fill
          priority
          className="object-cover object-center filter brightness-[0.92]"
          sizes="100vw"
        />
        {/* Subtle warm gradient overlay to guarantee text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 h-full min-h-[580px] lg:min-h-[700px] flex items-center">
        <div className="max-w-xl text-[#faf8f5] py-16">
          <p className="text-xs sm:text-sm uppercase tracking-[0.25em] text-[#e8dfd5] font-light mb-3">
            {isAr ? "تشكيلة الخريف والشتاء" : "AW COLLECTION"}
          </p>

          <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl font-light tracking-wide leading-[1.1] text-[#faf8f5] mb-4 sm:mb-6">
            {isAr ? "راحة تليق بكل تفاصيلك." : "Comfort for every you."}
          </h1>

          <p className="text-sm sm:text-base text-[#eee7de]/90 font-light max-w-md leading-relaxed mb-8 sm:mb-10 tracking-wide">
            {isAr
              ? "قطع كلاسيكية خالدة، صُممت لتكون جزءاً أساسياً من يومك وأسلوب حياتك."
              : "Timeless pieces, made to be part of your everyday."}
          </p>

          <button
            onClick={onShopNow}
            className="inline-block px-8 py-3.5 text-xs sm:text-sm uppercase tracking-[0.25em] border border-[#faf8f5]/80 hover:bg-[#faf8f5] hover:text-[#2b1810] text-[#faf8f5] transition-all duration-300 backdrop-blur-[2px] cursor-pointer"
          >
            {isAr ? "تسوق الآن" : "SHOP NOW"}
          </button>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

interface FooterProps {
  lang: "en" | "ar";
  onNavigateSection: (sectionId: string) => void;
}

export default function Footer({ lang, onNavigateSection }: FooterProps) {
  const isAr = lang === "ar";
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <footer id="about-section" className="bg-[#241512] text-[#e8dfd5] border-t border-[#3a2520]">
      {/* Upper Footer: Logo, Links, Newsletter */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 sm:gap-12 pb-12 border-b border-[#3b241e]">
          {/* Brand Logo */}
          <div>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl font-light tracking-[0.3em] text-[#faf8f5]">
              NOV
            </h2>
            <p className="text-xs text-[#a39086] mt-2 font-light max-w-xs leading-relaxed">
              {isAr
                ? "قطع يومية خالدة، صُممت لترافقك بكل راحة ورقي."
                : "Timeless pieces, made to be part of your everyday."}
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center gap-6 sm:gap-10 text-xs uppercase tracking-[0.2em] font-medium text-[#d4c5b9]">
            <button
              onClick={() => onNavigateSection("products-section")}
              className="hover:text-white transition cursor-pointer"
            >
              {isAr ? "المتجر" : "SHOP"}
            </button>
            <button
              onClick={() => onNavigateSection("about-section")}
              className="hover:text-white transition cursor-pointer"
            >
              {isAr ? "عن نوف" : "ABOUT"}
            </button>
            <a href="#contact" className="hover:text-white transition cursor-pointer">
              {isAr ? "اتصل بنا" : "CONTACT"}
            </a>
            <a href="#faq" className="hover:text-white transition cursor-pointer">
              {isAr ? "الأسئلة الشائعة" : "FAQ"}
            </a>
          </nav>

          {/* Join Our Journey Newsletter */}
          <div className="w-full lg:w-auto">
            <form onSubmit={handleSubscribe} className="flex items-center">
              <div className="relative flex items-center bg-[#2f1b17] border border-[#50342b] focus-within:border-[#967669] transition">
                <input
                  type="email"
                  required
                  placeholder={isAr ? "انضم لرحلتنا (البريد الإلكتروني)" : "JOIN OUR JOURNEY"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 bg-transparent text-xs text-[#faf8f5] placeholder:text-[#9e8b83] placeholder:tracking-[0.2em] placeholder:uppercase focus:outline-none w-56 sm:w-64"
                />
                <button
                  type="submit"
                  className="px-4 py-3 text-[#d4c5b9] hover:text-white transition border-l border-[#50342b] cursor-pointer"
                  aria-label="Subscribe"
                >
                  {subscribed ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </div>
            </form>
            {subscribed && (
              <p className="text-[10px] text-emerald-400 mt-1 tracking-wider">
                {isAr ? "شكراً لانضمامك إلى نوف." : "Welcome to the NOV journey."}
              </p>
            )}
          </div>
        </div>

        {/* Lower Footer: Tagline & Social Icons */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#a39086] tracking-[0.2em] uppercase font-light">
          <div>
            <span>{isAr ? "صُنع ليكون لك." : "MADE TO BE YOURS."}</span>
            <span className="mx-2 text-[#574037]">|</span>
            <span className="text-[10px] text-[#86746b]">
              © {new Date().getFullYear()} NOV BOUTIQUE QATAR
            </span>
          </div>

          {/* Social Icons matching design */}
          <div className="flex items-center space-x-5 text-[#c7b7aa]">
            {/* Instagram SVG */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition p-1"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4 fill-none stroke-current stroke-[1.8]" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>

            {/* TikTok SVG */}
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition p-1"
              aria-label="TikTok"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.35 22a6.33 6.33 0 0 0 6.33-6.32V8.75a8.16 8.16 0 0 0 4.91 1.63v-3.5a4.88 4.88 0 0 1-1-.19Z" />
              </svg>
            </a>

            {/* Pinterest SVG */}
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition p-1"
              aria-label="Pinterest"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0a12 12 0 0 0-4.37 23.18c-.05-.98-.1-2.48.02-3.55l.89-3.77s-.22-.44-.22-1.09c0-1.02.59-1.78 1.33-1.78.63 0 .93.47.93 1.04 0 .63-.4 1.58-.61 2.45-.17.74.37 1.34 1.1 1.34 1.32 0 2.33-1.39 2.33-3.4 0-1.78-1.28-3.03-3.11-3.03-2.27 0-3.6 1.7-3.6 3.46 0 .69.26 1.42.59 1.82a.24.24 0 0 1 .06.23c-.07.28-.22.88-.25 1-.04.17-.14.21-.32.13-1.2-.55-1.95-2.29-1.95-3.69 0-3 2.18-5.76 6.3-5.76 3.36 0 5.96 2.4 5.96 5.6 0 3.34-2.11 6.03-5.03 6.03-.98 0-1.91-.51-2.22-1.12l-.6 2.3c-.22.84-.81 1.9-1.21 2.54A12 12 0 1 0 12 0Z" />
              </svg>
            </a>

            {/* YouTube SVG */}
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition p-1"
              aria-label="YouTube"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

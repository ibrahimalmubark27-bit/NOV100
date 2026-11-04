"use client";

import React, { useState, useEffect } from "react";
import { Search, X, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { ProductType } from "@/types";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: ProductType[];
  onSelectProduct: (product: ProductType) => void;
  lang: "en" | "ar";
}

export default function SearchModal({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  lang,
}: SearchModalProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const isAr = lang === "ar";

  useEffect(() => {
    if (isOpen) {
      setSearchTerm("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = products.filter((p) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      p.name.toLowerCase().includes(term) ||
      (p.nameAr && p.nameAr.toLowerCase().includes(term)) ||
      p.category.toLowerCase().includes(term) ||
      (p.categoryAr && p.categoryAr.toLowerCase().includes(term)) ||
      p.description.toLowerCase().includes(term)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-[#f6f3ee] border border-[#d8cdbf] shadow-2xl rounded-sm overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#e5ddd2] flex items-center gap-3">
          <Search className="w-5 h-5 text-[#8c7a72] shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder={
              isAr
                ? "ابحث عن هودي، بيجاما، قبعة، حقيبة، أو إكسسوار..."
                : "Search hoodies, sleepwear, caps, bags, accessories..."
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm text-[#2b1810] placeholder:text-[#9e8b83] focus:outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="p-1 text-[#8c7a72] hover:text-[#2b1810] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs uppercase tracking-wider text-[#6b5850] hover:text-[#2b1810] cursor-pointer border border-[#d8cebf]"
          >
            {isAr ? "إغلاق" : "ESC"}
          </button>
        </div>

        {/* Results List */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3">
          <div className="text-[11px] uppercase tracking-wider text-[#826f67] font-medium flex justify-between">
            <span>{isAr ? "نتائج البحث" : "Search Results"}</span>
            <span>({filtered.length})</span>
          </div>

          {filtered.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#8c7870]">
              {isAr ? "لم نجد أي منتجات تطابق بحثك" : "No products found matching your search"}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectProduct(item);
                    onClose();
                  }}
                  className="flex items-center gap-3 p-2.5 bg-[#fbf9f6] border border-[#e2d8cb] hover:border-[#2b1810] cursor-pointer transition"
                >
                  <div className="relative w-14 h-14 bg-[#ebe4d8] shrink-0 overflow-hidden">
                    <Image
                      src={item.imageUrl || "/images/hoodie-product.jpg"}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-medium uppercase tracking-wider text-[#2b1810] truncate">
                      {isAr ? item.nameAr || item.name : item.name}
                    </h4>
                    <p className="text-[10px] text-[#857168] uppercase tracking-wide">
                      {isAr ? item.categoryAr || item.category : item.category}
                    </p>
                    <p className="text-xs text-[#2b1810] font-medium mt-0.5">
                      {item.currency} {parseFloat(item.price).toFixed(0)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

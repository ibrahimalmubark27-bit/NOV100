"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ShoppingBag, ShieldCheck, Truck, RefreshCw, Check } from "lucide-react";
import { ProductType } from "@/types";

interface ProductDetailModalProps {
  product: ProductType | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: ProductType, color: string, size: string, quantity: number) => void;
  lang: "en" | "ar";
}

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  lang,
}: ProductDetailModalProps) {
  const isAr = lang === "ar";

  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [addedNotice, setAddedNotice] = useState(false);

  // Initialize defaults when product opens
  React.useEffect(() => {
    if (product) {
      if (product.colorSwatches && product.colorSwatches.length > 0) {
        setSelectedColor(product.colorSwatches[0].name);
      } else {
        setSelectedColor("Standard");
      }

      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      } else {
        setSelectedSize("M");
      }
      setQuantity(1);
      setAddedNotice(false);
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedSize, quantity);
    setAddedNotice(true);
    setTimeout(() => {
      setAddedNotice(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#f6f3ee] border border-[#d8cdbf] shadow-2xl rounded-sm overflow-hidden my-8 max-h-[90vh] flex flex-col md:flex-row">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-[#6e5950] hover:text-[#2b1810] transition bg-white/70 rounded-full md:bg-transparent cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Product Image */}
        <div className="relative w-full md:w-1/2 min-h-[300px] md:min-h-[460px] bg-[#ebe4d8]">
          <Image
            src={product.imageUrl || "/images/hoodie-product.jpg"}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        {/* Right Side: Product Details */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#826f67] font-medium">
              {isAr ? product.categoryAr || product.category : product.category}
            </span>

            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#2b1810] mt-1 tracking-wide">
              {isAr ? product.nameAr || product.name : product.name}
            </h2>

            <div className="text-lg text-[#2b1810] font-medium tracking-wide mt-2">
              {product.currency} {parseFloat(product.price).toFixed(0)}
            </div>

            <p className="text-xs text-[#6e5c54] font-light leading-relaxed mt-4">
              {isAr ? product.descriptionAr || product.description : product.description}
            </p>

            {/* Color Swatches */}
            {product.colorSwatches && product.colorSwatches.length > 0 && (
              <div className="mt-5">
                <div className="text-[11px] uppercase tracking-wider text-[#523e37] font-medium mb-2">
                  <span>{isAr ? "اللون:" : "Color:"} </span>
                  <span className="text-[#847169] font-normal">{selectedColor}</span>
                </div>
                <div className="flex items-center gap-2">
                  {product.colorSwatches.map((swatch, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColor(swatch.name)}
                      className={`relative p-0.5 rounded-full transition cursor-pointer ${
                        selectedColor === swatch.name
                          ? "ring-2 ring-[#2b1810] scale-110"
                          : "opacity-80 hover:opacity-100"
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-black/15 block"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mt-5">
                <div className="text-[11px] uppercase tracking-wider text-[#523e37] font-medium mb-2">
                  <span>{isAr ? "المقاس:" : "Size:"} </span>
                  <span className="text-[#847169] font-normal">{selectedSize}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-xs tracking-wider transition cursor-pointer border ${
                        selectedSize === size
                          ? "bg-[#2b1810] text-[#faf8f5] border-[#2b1810] font-medium"
                          : "bg-[#fbf9f6] text-[#5e4b44] border-[#ded5c7] hover:border-[#b8a99a]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-5 flex items-center gap-4">
              <span className="text-[11px] uppercase tracking-wider text-[#523e37] font-medium">
                {isAr ? "الكمية" : "Quantity"}
              </span>
              <div className="flex items-center border border-[#d8cebf] bg-[#fbf9f6]">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-xs text-[#523e37] hover:bg-[#ede5d8] transition cursor-pointer"
                >
                  -
                </button>
                <span className="px-3 text-xs font-medium text-[#2b1810]">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-xs text-[#523e37] hover:bg-[#ede5d8] transition cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action Button & Store Perks */}
          <div className="mt-6 pt-4 border-t border-[#e5ddd2]">
            <button
              onClick={handleAdd}
              className={`w-full py-3 text-xs uppercase tracking-[0.2em] font-medium transition duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                addedNotice
                  ? "bg-emerald-800 text-white"
                  : "bg-[#2b1810] hover:bg-[#41281e] text-[#faf8f5]"
              }`}
            >
              {addedNotice ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>{isAr ? "تمت الإضافة للسلة بنجاح!" : "Added to Bag!"}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {isAr
                      ? `إضافة إلى السلة • ${product.currency} ${(parseFloat(product.price) * quantity).toFixed(0)}`
                      : `ADD TO BAG • ${product.currency} ${(parseFloat(product.price) * quantity).toFixed(0)}`}
                  </span>
                </>
              )}
            </button>

            {/* Reassurance notes */}
            <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] text-[#87756d]">
              <div className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#5e4a42]" />
                <span>{isAr ? "توصيل خلال 24-48 ساعة" : "Express GCC Delivery"}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5 text-[#5e4a42]" />
                <span>{isAr ? "استرجاع مجاني خلال 14 يوماً" : "14-day free returns"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

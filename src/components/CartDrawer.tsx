"use client";

import React from "react";
import Image from "next/image";
import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { CartItem } from "@/types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
  lang: "en" | "ar";
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  lang,
}: CartDrawerProps) {
  const isAr = lang === "ar";

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.product.price) * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />

      <div className={`fixed inset-y-0 ${isAr ? "left-0" : "right-0"} max-w-full flex pl-10`}>
        <div className="w-screen max-w-md bg-[#f6f3ee] border-l border-[#dcd2c4] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-[#e5ddd2] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#2b1810]" />
              <h2 className="font-serif-luxury text-xl font-light text-[#2b1810] tracking-wider uppercase">
                {isAr ? "حقيبة التسوق" : "YOUR BAG"}
              </h2>
              <span className="text-xs text-[#7e6b63]">({cartItems.length})</span>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-[#6e5a52] hover:text-[#2b1810] transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="py-20 text-center flex flex-col items-center">
                <ShoppingBag className="w-12 h-12 text-[#b0a094] stroke-[1] mb-3" />
                <p className="font-serif-luxury text-xl text-[#3b2721] mb-2">
                  {isAr ? "حقيبتك فارغة حالياً" : "Your bag is empty"}
                </p>
                <p className="text-xs text-[#826f67] max-w-xs mb-6">
                  {isAr
                    ? "استكشف تشكيلتنا الجديدة وأضف لمستك الخاصة من الراحة والأناقة."
                    : "Explore our AW collection to discover elevated comfort for every day."}
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#2b1810] text-[#faf8f5] text-xs uppercase tracking-widest hover:bg-[#3f271d] transition cursor-pointer"
                >
                  {isAr ? "متابعة التسوق" : "Continue Shopping"}
                </button>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div
                  key={`${item.product.id}-${idx}`}
                  className="flex gap-4 pb-4 border-b border-[#e8dfd4] items-start"
                >
                  <div className="relative w-20 h-20 bg-[#ebe4d8] border border-[#dcd2c4] shrink-0 overflow-hidden">
                    <Image
                      src={item.product.imageUrl || "/images/hoodie-product.jpg"}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between min-h-[5rem]">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="text-xs uppercase tracking-wider font-medium text-[#2b1810] line-clamp-1">
                          {isAr ? item.product.nameAr || item.product.name : item.product.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(idx)}
                          className="text-[#99877e] hover:text-rose-600 transition p-0.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-[11px] text-[#7d6b63] mt-0.5 space-x-2">
                        {item.selectedColor && <span>{item.selectedColor}</span>}
                        {item.selectedSize && <span>/ {item.selectedSize}</span>}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-[#d8cebf] bg-[#fbf9f6]">
                        <button
                          onClick={() => onUpdateQuantity(idx, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 text-xs text-[#523e37] hover:bg-[#ede5d8] transition cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-medium text-[#2b1810]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-[#523e37] hover:bg-[#ede5d8] transition cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-xs font-medium text-[#2b1810]">
                        {item.product.currency} {(parseFloat(item.product.price) * item.quantity).toFixed(0)}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer / Subtotal & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-[#e5ddd2] bg-[#f2ece2]">
              <div className="flex items-center justify-between text-xs tracking-wider uppercase text-[#614e47] mb-2">
                <span>{isAr ? "المجموع الفرعي" : "Subtotal"}</span>
                <span className="text-sm font-semibold text-[#2b1810]">
                  QAR {subtotal.toFixed(0)}
                </span>
              </div>
              <p className="text-[10px] text-[#8c7870] mb-4">
                {isAr
                  ? "شحن مجاني لكافة الطلبات داخل دولة قطر."
                  : "Complimentary shipping across Qatar. Taxes included."}
              </p>

              <button
                onClick={onCheckout}
                className="w-full py-3.5 bg-[#2b1810] hover:bg-[#3f271d] text-[#faf8f5] text-xs uppercase tracking-[0.2em] font-medium transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isAr ? "إتمام الطلب" : "PROCEED TO CHECKOUT"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

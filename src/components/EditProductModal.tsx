"use client";

import React, { useState, useEffect } from "react";
import { X, Check, Save } from "lucide-react";
import Image from "next/image";
import { ProductType, UserRole } from "@/types";

interface EditProductModalProps {
  product: ProductType | null;
  isOpen: boolean;
  onClose: () => void;
  onProductUpdated: () => void;
  currentRole: UserRole;
  lang: "en" | "ar";
}

const PRESET_IMAGES = [
  { label: "Hoodie", url: "/images/hoodie-product.jpg" },
  { label: "Pajama Set", url: "/images/pajama.jpg" },
  { label: "Signature Cap", url: "/images/cap.jpg" },
  { label: "Daily Tote", url: "/images/tote.jpg" },
  { label: "Silk Scrunchie", url: "/images/scrunchie.jpg" },
  { label: "Folded Knits", url: "/images/folded-knits.jpg" },
];

export default function EditProductModal({
  product,
  isOpen,
  onClose,
  onProductUpdated,
  currentRole,
  lang,
}: EditProductModalProps) {
  const isAr = lang === "ar";
  const [name, setName] = useState("");
  const [nameAr, setNameAr] = useState("");
  const [category, setCategory] = useState("Hoodies");
  const [categoryAr, setCategoryAr] = useState("هوديات");
  const [price, setPrice] = useState("220");
  const [stock, setStock] = useState("20");
  const [description, setDescription] = useState("");
  const [descriptionAr, setDescriptionAr] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isFeatured, setIsFeatured] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (product) {
      setName(product.name || "");
      setNameAr(product.nameAr || "");
      setCategory(product.category || "Hoodies");
      setCategoryAr(product.categoryAr || "هوديات");
      setPrice(product.price ? parseFloat(product.price).toString() : "220");
      setStock(product.stock !== undefined ? product.stock.toString() : "20");
      setDescription(product.description || "");
      setDescriptionAr(product.descriptionAr || "");
      setImageUrl(product.imageUrl || "/images/hoodie-product.jpg");
      setIsFeatured(Boolean(product.isFeatured));
    }
  }, [product]);

  if (!isOpen || !product) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-user-role": currentRole,
        },
        body: JSON.stringify({
          name,
          nameAr: nameAr || name,
          category,
          categoryAr: categoryAr || category,
          price,
          stock: parseInt(stock, 10) || 0,
          description,
          descriptionAr,
          imageUrl,
          isFeatured,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to update product");
      }

      onProductUpdated();
      onClose();
    } catch (err: unknown) {
      const error = err as Error;
      setErrorMsg(error.message || "Failed to update product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#f6f3ee] border border-[#d8cdbf] shadow-2xl rounded-sm p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#6e5950] hover:text-[#2b1810] transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 border-b border-[#e5ddd2] pb-3">
          <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-[#2b1810] text-[#faf8f5]">
            {isAr ? "تعديل المنتج" : "EDIT PRODUCT"}
          </span>
          <h2 className="font-serif-luxury text-2xl font-light text-[#2b1810] mt-2">
            {isAr ? `تعديل: ${product.nameAr || product.name}` : `Edit: ${product.name}`}
          </h2>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                {isAr ? "الاسم (إنجليزي)" : "Name (EN)"}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                {isAr ? "الاسم (عربي)" : "Name (AR)"}
              </label>
              <input
                type="text"
                value={nameAr}
                onChange={(e) => setNameAr(e.target.value)}
                dir="rtl"
                className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                {isAr ? "القسم" : "Category"}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
              >
                <option value="Hoodies">Hoodies</option>
                <option value="Sleepwear">Sleepwear</option>
                <option value="Caps">Caps</option>
                <option value="Bags">Bags</option>
                <option value="Accessories">Accessories</option>
                <option value="Essentials">Essentials</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                {isAr ? "السعر (QAR)" : "Price (QAR)"}
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                {isAr ? "المخزون" : "Stock"}
              </label>
              <input
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
              {isAr ? "صورة المنتج" : "Image URL / Presets"}
            </label>
            <div className="flex gap-2 mb-2">
              {PRESET_IMAGES.map((img) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => setImageUrl(img.url)}
                  className={`relative w-10 h-10 rounded border overflow-hidden cursor-pointer ${
                    imageUrl === img.url ? "ring-2 ring-[#2b1810]" : "opacity-70"
                  }`}
                >
                  <Image src={img.url} alt={img.label} fill className="object-cover" />
                </button>
              ))}
            </div>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full px-3 py-1.5 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="edit-featured"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="accent-[#2b1810] cursor-pointer"
            />
            <label htmlFor="edit-featured" className="text-xs text-[#42312b] cursor-pointer">
              {isAr ? "عرض في تشكيلة الصفحة الرئيسية" : "Show in Featured Collection"}
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-[#e5ddd2]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-[#d8cebf] text-[#614e46] text-xs uppercase tracking-wider hover:bg-[#eee7dc] transition cursor-pointer"
            >
              {isAr ? "إلغاء" : "Cancel"}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-[#2b1810] hover:bg-[#3f271d] text-[#faf8f5] text-xs uppercase tracking-widest font-medium transition cursor-pointer flex items-center gap-1.5 disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSubmitting ? (isAr ? "جاري الحفظ..." : "Saving...") : isAr ? "حفظ التعديلات" : "Save Changes"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { X, Plus, Image as ImageIcon, ShieldAlert, Check, Sparkles } from "lucide-react";
import Image from "next/image";
import { UserRole } from "@/types";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProductCreated: () => void;
  currentRole: UserRole;
  onRequestRoleChange: (role: UserRole) => void;
  lang: "en" | "ar";
}

const PRESET_IMAGES = [
  { label: "Hoodie", url: "/images/hoodie-product.jpg" },
  { label: "Pajama Set", url: "/images/pajama.jpg" },
  { label: "Signature Cap", url: "/images/cap.jpg" },
  { label: "Daily Tote", url: "/images/tote.jpg" },
  { label: "Silk Scrunchie", url: "/images/scrunchie.jpg" },
  { label: "Folded Knits", url: "/images/folded-knits.jpg" },
  { label: "Editorial Flatlay", url: "/images/hero.jpg" },
  { label: "Bed Linen", url: "/images/bed-linen.jpg" },
];

const PRESET_COLORS = [
  { name: "Cream Oatmeal", hex: "#eae4d9" },
  { name: "Dark Chocolate", hex: "#2b1810" },
  { name: "Soft Grey", hex: "#c8c4be" },
  { name: "Linen Sand", hex: "#e5ded3" },
  { name: "Pure Black", hex: "#151515" },
  { name: "Champagne", hex: "#dfd5c6" },
];

export default function AddProductModal({
  isOpen,
  onClose,
  onProductCreated,
  currentRole,
  onRequestRoleChange,
  lang,
}: AddProductModalProps) {
  const isAr = lang === "ar";
  const hasPermission = currentRole === "admin" || currentRole === "product_manager";

  const [name, setName] = useState("");
  const [nameAr, setNameAr] = useState("");
  const [category, setCategory] = useState("Hoodies");
  const [categoryAr, setCategoryAr] = useState("هوديات");
  const [price, setPrice] = useState("240");
  const [stock, setStock] = useState("25");
  const [description, setDescription] = useState("");
  const [descriptionAr, setDescriptionAr] = useState("");
  const [imageUrl, setImageUrl] = useState("/images/hoodie-product.jpg");
  const [isFeatured, setIsFeatured] = useState(true);
  const [selectedColors, setSelectedColors] = useState([
    { name: "Cream Oatmeal", hex: "#eae4d9" },
    { name: "Dark Chocolate", hex: "#2b1810" },
  ]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>(["S", "M", "L"]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setCategory(val);
    const categoryMap: Record<string, string> = {
      Hoodies: "هوديات",
      Sleepwear: "ملابس نوم",
      Caps: "قبعات",
      Bags: "حقائب",
      Accessories: "إكسسوارات",
      Essentials: "أساسيات",
    };
    setCategoryAr(categoryMap[val] || val);
  };

  const toggleColor = (colorObj: { name: string; hex: string }) => {
    if (selectedColors.some((c) => c.name === colorObj.name)) {
      setSelectedColors(selectedColors.filter((c) => c.name !== colorObj.name));
    } else {
      setSelectedColors([...selectedColors, colorObj]);
    }
  };

  const toggleSize = (size: string) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter((s) => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) {
      setErrorMsg(isAr ? "يرجى تعبئة اسم المنتج والسعر" : "Please fill in name and price");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-user-role": currentRole,
        },
        body: JSON.stringify({
          name,
          nameAr: nameAr || name,
          description: description || "Timeless luxury piece, crafted for everyday comfort.",
          descriptionAr: descriptionAr || "قطعة فاخرة وعصرية مصممة لراحتك اليومية.",
          category,
          categoryAr: categoryAr || category,
          price,
          stock: parseInt(stock, 10) || 20,
          imageUrl,
          isFeatured,
          colorSwatches: selectedColors,
          sizes: selectedSizes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to create product");
      }

      onProductCreated();
      onClose();
    } catch (err: unknown) {
      const error = err as Error;
      setErrorMsg(error.message || "Failed to create product");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#f6f3ee] border border-[#d8cdbf] shadow-2xl rounded-sm my-8 p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#6e5950] hover:text-[#2b1810] transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Permission Guard Notice */}
        {!hasPermission ? (
          <div className="py-8 text-center flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center text-amber-800 mb-4">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <h3 className="font-serif-luxury text-2xl font-medium text-[#2b1810] mb-2">
              {isAr ? "صلاحيات إضافة المنتجات مقيدة" : "Product Addition Restricted"}
            </h3>
            <p className="text-xs sm:text-sm text-[#735f56] max-w-md mb-6 leading-relaxed">
              {isAr
                ? "أنت حالياً تتصفح كـ (متسوق). إضافة وتعديل المنتجات متاح فقط للمدير العام (Admin) ومشرفي المنتجات (Product Managers)."
                : "You are currently browsing as a Shopper. Adding and modifying products requires Admin or Product Manager permissions."}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onRequestRoleChange("admin")}
                className="px-5 py-2.5 bg-[#2b1810] hover:bg-[#3f271d] text-[#f6f3ee] text-xs uppercase tracking-widest font-medium transition cursor-pointer flex items-center justify-center gap-2"
              >
                <span>👑</span>
                <span>{isAr ? "الترقية إلى المدير العام (Admin)" : "Switch to Admin (Full Access)"}</span>
              </button>
              <button
                onClick={() => onRequestRoleChange("product_manager")}
                className="px-5 py-2.5 bg-[#5c3e34] hover:bg-[#482f27] text-[#f6f3ee] text-xs uppercase tracking-widest font-medium transition cursor-pointer flex items-center justify-center gap-2"
              >
                <span>✍️</span>
                <span>{isAr ? "الترقية إلى مدير منتجات" : "Switch to Product Manager"}</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-6 border-b border-[#e5ddd2] pb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-0.5 bg-[#2b1810] text-[#f6f3ee] uppercase tracking-wider font-medium">
                  {currentRole === "admin" ? "ADMIN" : "PRODUCT MANAGER"}
                </span>
                <span className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  {isAr ? "صلاحية الإضافة مفعلة" : "Authorized to add products"}
                </span>
              </div>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-light text-[#2b1810] mt-2 tracking-wide">
                {isAr ? "إضافة منتج جديد للمتجر" : "Add New Product to Store"}
              </h2>
              <p className="text-xs text-[#7e6c64] font-light mt-1">
                {isAr
                  ? "سيتم حفظ المنتج مباشرة في قاعدة البيانات وعرضه فوراً في واجهة المتجر"
                  : "The product will be stored in PostgreSQL and rendered instantly in the catalog"}
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Product Titles: English & Arabic */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "اسم المنتج (إنجليزي)" : "Product Name (EN) *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. OVERSIZED FLEECE HOODIE"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "اسم المنتج (عربي)" : "Product Name (AR)"}
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: هودي قطني مريح"
                    value={nameAr}
                    onChange={(e) => setNameAr(e.target.value)}
                    dir="rtl"
                    className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                  />
                </div>
              </div>

              {/* Category & Price & Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "القسم" : "Category *"}
                  </label>
                  <select
                    value={category}
                    onChange={handleCategoryChange}
                    className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                  >
                    <option value="Hoodies">Hoodies (هوديات)</option>
                    <option value="Sleepwear">Sleepwear (ملابس نوم)</option>
                    <option value="Caps">Caps (قبعات)</option>
                    <option value="Bags">Bags (حقائب)</option>
                    <option value="Accessories">Accessories (إكسسوارات)</option>
                    <option value="Essentials">Essentials (أساسيات)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "السعر (QAR)" : "Price (QAR) *"}
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "الكمية بالمخزون" : "Stock Quantity"}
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

              {/* Image Selection with Preview & Presets */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                  {isAr ? "صورة المنتج" : "Product Image"}
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {PRESET_IMAGES.map((img) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setImageUrl(img.url)}
                      className={`relative w-12 h-12 rounded border overflow-hidden cursor-pointer ${
                        imageUrl === img.url
                          ? "ring-2 ring-[#2b1810] border-transparent"
                          : "border-[#d8cebf] opacity-75 hover:opacity-100"
                      }`}
                      title={img.label}
                    >
                      <Image src={img.url} alt={img.label} fill className="object-cover" />
                      {imageUrl === img.url && (
                        <div className="absolute inset-0 bg-[#2b1810]/40 flex items-center justify-center">
                          <Check className="w-3.5 h-3.5 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder={isAr ? "أو أدخل رابط صورة مخصص URL" : "Or enter custom image URL"}
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3 py-1.5 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                />
              </div>

              {/* Color Swatches Selection */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1.5 font-medium">
                  {isAr ? "خيارات الألوان (Color Swatches)" : "Available Colors"}
                </label>
                <div className="flex flex-wrap gap-2">
                  {PRESET_COLORS.map((color) => {
                    const isSelected = selectedColors.some((c) => c.name === color.name);
                    return (
                      <button
                        type="button"
                        key={color.name}
                        onClick={() => toggleColor(color)}
                        className={`flex items-center gap-1.5 px-2.5 py-1 text-xs border rounded cursor-pointer transition ${
                          isSelected
                            ? "border-[#2b1810] bg-[#eee7dd] text-[#2b1810] font-medium"
                            : "border-[#dfd6c8] bg-[#fbf9f5] text-[#6d5b53]"
                        }`}
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-black/20"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span>{color.name}</span>
                        {isSelected && <Check className="w-3 h-3 text-[#2b1810]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sizes Selection */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1.5 font-medium">
                  {isAr ? "المقاسات المتاحة" : "Available Sizes"}
                </label>
                <div className="flex gap-2">
                  {["XS", "S", "M", "L", "XL", "One Size"].map((size) => {
                    const isSelected = selectedSizes.includes(size);
                    return (
                      <button
                        type="button"
                        key={size}
                        onClick={() => toggleSize(size)}
                        className={`px-3 py-1 text-xs border cursor-pointer transition ${
                          isSelected
                            ? "bg-[#2b1810] text-[#faf8f5] border-[#2b1810]"
                            : "bg-[#fbf9f5] text-[#5c4a43] border-[#dcd2c4]"
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Descriptions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "الوصف (إنجليزي)" : "Description (EN)"}
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Timeless pieces, made to be part of your everyday."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "الوصف (عربي)" : "Description (AR)"}
                  </label>
                  <textarea
                    rows={2}
                    placeholder="قطعة كلاسيكية مريحة مصنوعة من أجود الخامات."
                    value={descriptionAr}
                    onChange={(e) => setDescriptionAr(e.target.value)}
                    dir="rtl"
                    className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                  />
                </div>
              </div>

              {/* Featured toggle */}
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featured-check"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="accent-[#2b1810] cursor-pointer"
                />
                <label htmlFor="featured-check" className="text-xs text-[#42312b] cursor-pointer">
                  {isAr
                    ? "عرض في الصفحة الرئيسية (Featured Collection)"
                    : "Display in Featured Collection on homepage"}
                </label>
              </div>

              {/* Submit Buttons */}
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
                  <Plus className="w-3.5 h-3.5" />
                  <span>
                    {isSubmitting
                      ? isAr
                        ? "جاري الإضافة..."
                        : "Adding..."
                      : isAr
                      ? "إضافة المنتج الآن"
                      : "Add Product"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

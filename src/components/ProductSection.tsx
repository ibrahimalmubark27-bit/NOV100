"use client";

import React from "react";
import Image from "next/image";
import { ProductType, UserRole } from "@/types";
import { Plus, Edit2, Trash2, ShoppingBag, Eye, Sparkles } from "lucide-react";

interface ProductSectionProps {
  products: ProductType[];
  isLoading: boolean;
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  currentRole: UserRole;
  lang: "en" | "ar";
  onProductClick: (product: ProductType) => void;
  onQuickAdd: (product: ProductType) => void;
  onOpenAddProduct: () => void;
  onEditProduct: (product: ProductType) => void;
  onDeleteProduct: (productId: number) => void;
}

const CATEGORY_TABS = [
  { id: "ALL", nameEn: "ALL", nameAr: "الكل" },
  { id: "Hoodies", nameEn: "HOODIES", nameAr: "هوديات" },
  { id: "Sleepwear", nameEn: "SLEEPWEAR", nameAr: "ملابس نوم" },
  { id: "Caps", nameEn: "CAPS", nameAr: "قبعات" },
  { id: "Bags", nameEn: "BAGS", nameAr: "حقائب" },
  { id: "Accessories", nameEn: "ACCESSORIES", nameAr: "إكسسوارات" },
];

export default function ProductSection({
  products,
  isLoading,
  selectedCategory,
  onSelectCategory,
  currentRole,
  lang,
  onProductClick,
  onQuickAdd,
  onOpenAddProduct,
  onEditProduct,
  onDeleteProduct,
}: ProductSectionProps) {
  const isAr = lang === "ar";
  const canAddProduct = currentRole === "admin" || currentRole === "product_manager";
  const canDeleteProduct = currentRole === "admin";

  return (
    <section id="products-section" className="w-full bg-[#f6f3ee] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching exact reference photo */}
        <div className="flex items-center justify-between pb-4 border-b border-[#e5ddd2]">
          <div className="flex items-center gap-2">
            <h2 className="text-xs sm:text-sm tracking-[0.25em] uppercase font-medium text-[#2b1810]">
              {isAr ? "التشكيلة المختارة" : "FEATURED COLLECTION"}
            </h2>
            {canAddProduct && (
              <span className="hidden sm:inline-flex text-[10px] px-2 py-0.5 bg-amber-100 text-amber-900 border border-amber-300 rounded font-medium items-center gap-1">
                <Sparkles className="w-2.5 h-2.5 text-amber-600" />
                {isAr ? "صلاحية الإدارة مفعلة" : "Admin Active"}
              </span>
            )}
          </div>

          <div className="flex items-center gap-4">
            {canAddProduct && (
              <button
                onClick={onOpenAddProduct}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2b1810] text-[#f6f3ee] hover:bg-[#3f271d] text-xs uppercase tracking-widest font-medium transition rounded shadow-xs cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isAr ? "+ إضافة منتج" : "+ Add Product"}</span>
              </button>
            )}

            <button
              onClick={() => onSelectCategory("ALL")}
              className="text-xs tracking-[0.2em] uppercase font-medium text-[#2b1810] hover:text-[#8c594c] transition flex items-center gap-1 cursor-pointer"
            >
              <span>{isAr ? "عرض الكل" : "VIEW ALL"}</span>
              <span className="text-sm">→</span>
            </button>
          </div>
        </div>

        {/* Category Filters Pill Tabs */}
        <div className="flex items-center gap-2 py-5 overflow-x-auto no-scrollbar">
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectCategory(tab.id)}
                className={`px-3.5 py-1 text-[11px] uppercase tracking-[0.18em] transition rounded-full whitespace-nowrap cursor-pointer ${
                  isActive
                    ? "bg-[#2b1810] text-[#f6f3ee] font-medium shadow-xs"
                    : "bg-[#ece5db] text-[#5e4b44] hover:bg-[#e1d8cc]"
                }`}
              >
                {isAr ? tab.nameAr : tab.nameEn}
              </button>
            );
          })}
        </div>

        {/* Product Grid - Exactly 5 items in a row matching the bottom row of the screenshot */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 pt-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="animate-pulse flex flex-col">
                <div className="w-full aspect-square bg-[#e8e0d4] rounded-sm mb-3" />
                <div className="h-3 w-3/4 bg-[#e8e0d4] rounded mb-2" />
                <div className="h-3 w-1/3 bg-[#e8e0d4] rounded" />
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16 bg-[#efe9df] rounded-sm p-8 border border-[#e4dcce]">
            <p className="text-sm tracking-wider uppercase text-[#5a4841] mb-3">
              {isAr ? "لا توجد منتجات في هذا القسم حالياً" : "No products found in this category"}
            </p>
            {canAddProduct && (
              <button
                onClick={onOpenAddProduct}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 bg-[#2b1810] text-[#f6f3ee] text-xs uppercase tracking-widest hover:bg-[#3f271d] transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                {isAr ? "إضافة أول منتج هنا" : "Add First Product Here"}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 pt-1">
            {products.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col relative text-left bg-transparent"
              >
                {/* Admin Management Floating Badges on Card */}
                {canAddProduct && (
                  <div className="absolute top-2 right-2 z-20 flex items-center gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 backdrop-blur-xs p-1 rounded">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditProduct(product);
                      }}
                      className="p-1 text-white hover:text-amber-300 transition cursor-pointer"
                      title={isAr ? "تعديل المنتج" : "Edit product"}
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    {canDeleteProduct && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (
                            confirm(
                              isAr
                                ? `هل أنت متأكد من حذف ${product.nameAr || product.name}؟`
                                : `Are you sure you want to delete ${product.name}?`
                            )
                          ) {
                            onDeleteProduct(product.id);
                          }
                        }}
                        className="p-1 text-white hover:text-rose-400 transition cursor-pointer"
                        title={isAr ? "حذف المنتج" : "Delete product"}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}

                {/* Square Product Image Container */}
                <div
                  onClick={() => onProductClick(product)}
                  className="relative w-full aspect-square bg-[#ece5db] overflow-hidden cursor-pointer border border-[#ded5c7] transition-all group-hover:border-[#b8a99a]"
                >
                  <Image
                    src={product.imageUrl || "/images/hoodie-product.jpg"}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Quick Add Overlay on desktop hover */}
                  <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/50 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 hidden sm:flex items-center justify-between gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickAdd(product);
                      }}
                      className="flex-1 py-1.5 bg-[#f6f3ee] hover:bg-white text-[#2b1810] text-[10px] tracking-wider uppercase font-medium flex items-center justify-center gap-1 transition"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>{isAr ? "إضافة للسلة" : "Quick Add"}</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onProductClick(product);
                      }}
                      className="p-1.5 bg-[#f6f3ee] hover:bg-white text-[#2b1810] transition"
                      title={isAr ? "عرض التفاصيل" : "Quick view"}
                    >
                      <Eye className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Product Meta Info exactly matching reference typography */}
                <div className="mt-3 flex flex-col">
                  <h3
                    onClick={() => onProductClick(product)}
                    className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase font-medium text-[#2b1810] hover:text-[#8c594c] transition cursor-pointer line-clamp-1"
                  >
                    {isAr ? product.nameAr || product.name : product.name}
                  </h3>

                  <div className="mt-1 text-[10px] sm:text-[11px] text-[#6e5b53] tracking-wider font-light flex items-center justify-between">
                    <span>
                      {product.currency} {parseFloat(product.price).toFixed(0)}
                    </span>
                    {canAddProduct && (
                      <span className="text-[9px] text-[#917d74]">
                        {isAr ? `المخزون: ${product.stock}` : `Stock: ${product.stock}`}
                      </span>
                    )}
                  </div>

                  {/* Color Swatches dots as in the photo */}
                  {product.colorSwatches && product.colorSwatches.length > 0 && (
                    <div className="flex items-center gap-1.5 mt-2">
                      {product.colorSwatches.map((swatch, idx) => (
                        <span
                          key={idx}
                          title={swatch.name}
                          style={{ backgroundColor: swatch.hex }}
                          className="w-2.5 h-2.5 rounded-full border border-black/20 inline-block shadow-2xs"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

"use client";

import React, { useState } from "react";
import { Search, ShoppingBag, User, Plus, ShieldCheck, Lock, SlidersHorizontal, Globe } from "lucide-react";
import { UserRole } from "@/types";

interface HeaderProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  lang: "en" | "ar";
  onLangToggle: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAddProduct: () => void;
  onOpenAdmin: () => void;
  onOpenSearch: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export default function Header({
  currentRole,
  onRoleChange,
  lang,
  onLangToggle,
  cartCount,
  onOpenCart,
  onOpenAddProduct,
  onOpenAdmin,
  onOpenSearch,
  onNavigateSection,
}: HeaderProps) {
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  const canAddProduct = currentRole === "admin" || currentRole === "product_manager";

  const isAr = lang === "ar";

  const getRoleBadge = () => {
    if (currentRole === "admin") {
      return {
        labelEn: "Admin (Full Access)",
        labelAr: "المدير العام (صلاحية كاملة)",
        color: "bg-[#2b1810] text-[#f6f3ee]",
        icon: "👑",
      };
    }
    if (currentRole === "product_manager") {
      return {
        labelEn: "Product Manager (Add/Edit)",
        labelAr: "مشرف المنتجات (إضافة وتعديل)",
        color: "bg-[#5c3e34] text-[#f6f3ee]",
        icon: "✍️",
      };
    }
    return {
      labelEn: "Shopper (Store View)",
      labelAr: "متسوق (عرض المتجر)",
      color: "bg-[#e5ded4] text-[#2b1810]",
      icon: "🛍️",
    };
  };

  const currentBadge = getRoleBadge();

  return (
    <header className="sticky top-0 z-40 bg-[#f6f3ee]/95 backdrop-blur-md border-b border-[#e8e1d7] transition-all">
      {/* Top Banner with Permissions Bar & Announcement */}
      <div className="bg-[#2b1810] text-[#eee7dc] text-xs py-1.5 px-4 tracking-wider flex flex-wrap items-center justify-between gap-2 border-b border-[#3e261f]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-medium uppercase tracking-[0.18em]">
            <span>{isAr ? "صُنع ليكون لك." : "MADE TO BE YOURS."}</span>
          </div>
          <span className="text-[#a48e84] hidden md:inline">|</span>
          <span className="text-[#c7b5a8] text-[11px] hidden md:inline">
            {isAr ? "توصيل سريع لكافة أنحاء قطر والخليج" : "Complimentary delivery across Qatar & GCC"}
          </span>
        </div>

        {/* Permission & Role Switcher Bar */}
        <div className="flex items-center gap-2">
          {/* Active Permission Pill */}
          <div className="relative">
            <button
              onClick={() => setRoleMenuOpen(!roleMenuOpen)}
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] bg-[#3e261f] hover:bg-[#4d3129] border border-[#674438] transition cursor-pointer text-amber-200"
              title={isAr ? "تبديل الصلاحية للتجربة" : "Switch role to test permissions"}
            >
              <span className="text-xs">{currentBadge.icon}</span>
              <span className="font-medium hidden sm:inline">
                {isAr ? currentBadge.labelAr : currentBadge.labelEn}
              </span>
              <span className="font-medium sm:hidden">
                {isAr ? "الصلاحية" : "Role"}
              </span>
              <SlidersHorizontal className="w-3 h-3 text-[#c7b5a8] ml-0.5" />
            </button>

            {/* Dropdown for Permissions test */}
            {roleMenuOpen && (
              <div
                className={`absolute ${isAr ? "left-0" : "right-0"} mt-2 w-72 bg-[#231512] text-[#f6f3ee] border border-[#523328] rounded-md shadow-2xl p-2.5 z-50 text-xs`}
              >
                <div className="px-2 py-1.5 border-b border-[#3d241c] mb-1.5">
                  <p className="font-semibold text-amber-200">
                    {isAr ? "نظام صلاحيات إضافة المنتجات" : "Product Management Permissions"}
                  </p>
                  <p className="text-[10px] text-[#a7948a] mt-0.5">
                    {isAr
                      ? "جرّب التبديل بين الأدوار لاختبار صلاحية الإضافة والتعديل"
                      : "Switch role to verify store & product adding permissions"}
                  </p>
                </div>

                {/* Role Option 1: Admin */}
                <button
                  onClick={() => {
                    onRoleChange("admin");
                    setRoleMenuOpen(false);
                  }}
                  className={`w-full text-left flex items-start gap-2.5 p-2 rounded hover:bg-[#382019] transition cursor-pointer ${
                    currentRole === "admin" ? "bg-[#3e241d] border border-amber-400/40" : ""
                  }`}
                >
                  <span className="text-base">👑</span>
                  <div className="flex-1">
                    <div className="font-semibold text-[#f6f3ee]">
                      {isAr ? "المدير العام (Admin)" : "Store Owner / Admin"}
                    </div>
                    <div className="text-[10px] text-[#b9a59b]">
                      {isAr
                        ? "صلاحيات كاملة: إضافة منتجات، تعديل، حذف، وإدارة الطلبات"
                        : "Full permissions: Add, edit, delete products & manage orders"}
                    </div>
                  </div>
                </button>

                {/* Role Option 2: Product Manager */}
                <button
                  onClick={() => {
                    onRoleChange("product_manager");
                    setRoleMenuOpen(false);
                  }}
                  className={`w-full text-left flex items-start gap-2.5 p-2 rounded hover:bg-[#382019] transition cursor-pointer mt-1 ${
                    currentRole === "product_manager" ? "bg-[#3e241d] border border-amber-400/40" : ""
                  }`}
                >
                  <span className="text-base">✍️</span>
                  <div className="flex-1">
                    <div className="font-semibold text-[#f6f3ee]">
                      {isAr ? "مدير المنتجات (Product Manager)" : "Product Manager"}
                    </div>
                    <div className="text-[10px] text-[#b9a59b]">
                      {isAr
                        ? "صلاحية إضافة وتعديل المنتجات وتحديث الأسعار والمخزون"
                        : "Add & edit products, update prices & inventory"}
                    </div>
                  </div>
                </button>

                {/* Role Option 3: Customer */}
                <button
                  onClick={() => {
                    onRoleChange("customer");
                    setRoleMenuOpen(false);
                  }}
                  className={`w-full text-left flex items-start gap-2.5 p-2 rounded hover:bg-[#382019] transition cursor-pointer mt-1 ${
                    currentRole === "customer" ? "bg-[#3e241d] border border-amber-400/40" : ""
                  }`}
                >
                  <span className="text-base">🛍️</span>
                  <div className="flex-1">
                    <div className="font-semibold text-[#f6f3ee]">
                      {isAr ? "متسوق / زائر (Customer)" : "Shopper / Customer"}
                    </div>
                    <div className="text-[10px] text-[#b9a59b]">
                      {isAr
                        ? "تصفح وشراء فقط (بدون صلاحيات إضافة المنتجات)"
                        : "Browse & shop only (no product adding permission)"}
                    </div>
                  </div>
                </button>
              </div>
            )}
          </div>

          {/* Quick Add Product Button in Header */}
          {canAddProduct ? (
            <button
              onClick={onOpenAddProduct}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/40 text-[11px] font-medium tracking-wide transition cursor-pointer animate-pulse"
              title={isAr ? "إضافة منتج جديد للمتجر" : "Add new product to store"}
            >
              <Plus className="w-3 h-3" />
              <span>{isAr ? "+ إضافة منتج" : "+ Add Product"}</span>
            </button>
          ) : (
            <span className="text-[10px] text-[#a7948a] hidden md:inline">
              <Lock className="w-2.5 h-2.5 inline mr-1" />
              {isAr ? "وضع التصفح" : "Browsing Mode"}
            </span>
          )}

          {/* Language Toggle */}
          <button
            onClick={onLangToggle}
            className="flex items-center gap-1 text-[11px] text-[#ded3c8] hover:text-white px-2 py-0.5 rounded hover:bg-[#3e261f] transition cursor-pointer"
          >
            <Globe className="w-3 h-3" />
            <span>{isAr ? "English" : "العربية"}</span>
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
        {/* Left Nav Links */}
        <nav className="flex items-center space-x-6 lg:space-x-8 text-xs font-medium tracking-[0.2em] uppercase text-[#3a2520]">
          <button
            onClick={() => onNavigateSection("products-section")}
            className="hover:text-[#8c594c] transition cursor-pointer"
          >
            {isAr ? "المتجر" : "SHOP"}
          </button>
          <button
            onClick={() => onNavigateSection("categories-section")}
            className="hover:text-[#8c594c] transition cursor-pointer"
          >
            {isAr ? "التشكيلات" : "COLLECTIONS"}
          </button>
          <button
            onClick={() => onNavigateSection("about-section")}
            className="hover:text-[#8c594c] transition cursor-pointer hidden sm:inline-block"
          >
            {isAr ? "عن نوف" : "ABOUT"}
          </button>
          {canAddProduct && (
            <button
              onClick={onOpenAdmin}
              className="text-[#8c594c] font-semibold hover:text-[#2b1810] transition cursor-pointer hidden md:flex items-center gap-1"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isAr ? "لوحة الإدارة" : "ADMIN PANEL"}</span>
            </button>
          )}
        </nav>

        {/* Center Brand Logo (NOV) */}
        <div className="absolute left-1/2 transform -translate-x-1/2 text-center">
          <a
            href="#"
            className="font-serif-luxury text-3xl sm:text-4xl tracking-[0.3em] font-light text-[#2b1810] hover:opacity-90 transition block"
          >
            NOV
          </a>
        </div>

        {/* Right Icons: Search, User/Role, Cart */}
        <div className="flex items-center space-x-5 text-[#2b1810]">
          <button
            onClick={onOpenSearch}
            className="p-1.5 hover:text-[#8c594c] transition cursor-pointer"
            aria-label="Search"
          >
            <Search className="w-4.5 h-4.5 stroke-[1.5]" />
          </button>

          <button
            onClick={onOpenAdmin}
            className="p-1.5 hover:text-[#8c594c] transition cursor-pointer relative"
            aria-label="User Account and Permissions"
            title={isAr ? "لوحة التحكم والصلاحيات" : "Account & Permissions"}
          >
            <User className="w-4.5 h-4.5 stroke-[1.5]" />
            {canAddProduct && (
              <span className="absolute top-0 right-0 w-2 h-2 bg-emerald-600 rounded-full" />
            )}
          </button>

          <button
            onClick={onOpenCart}
            className="p-1.5 hover:text-[#8c594c] transition cursor-pointer relative"
            aria-label="Cart"
          >
            <ShoppingBag className="w-4.5 h-4.5 stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#2b1810] text-[#f6f3ee] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

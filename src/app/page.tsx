"use client";

import React, { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import SplitBanners from "@/components/SplitBanners";
import ProductSection from "@/components/ProductSection";
import Footer from "@/components/Footer";
import AddProductModal from "@/components/AddProductModal";
import EditProductModal from "@/components/EditProductModal";
import ProductDetailModal from "@/components/ProductDetailModal";
import CartDrawer from "@/components/CartDrawer";
import CheckoutModal from "@/components/CheckoutModal";
import SearchModal from "@/components/SearchModal";
import AdminPanelDrawer from "@/components/AdminPanelDrawer";
import { ProductType, CartItem, UserRole } from "@/types";
import { Sparkles, Plus, ShieldCheck, X } from "lucide-react";

export default function HomePage() {
  const [lang, setLang] = useState<"en" | "ar">("ar");
  const [currentRole, setCurrentRole] = useState<UserRole>("admin"); // Default to admin so user immediately tests product additions!
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  // Modals & Drawers
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [isEditProductOpen, setIsEditProductOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductType | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [viewingProduct, setViewingProduct] = useState<ProductType | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Cart
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const url =
        selectedCategory && selectedCategory !== "ALL"
          ? `/api/products?category=${encodeURIComponent(selectedCategory)}`
          : "/api/products";
      const res = await fetch(url);
      const data = await res.json();
      if (data.success && data.products) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error("Failed to load products:", err);
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Cart actions
  const handleAddToCart = (
    product: ProductType,
    color: string = "Standard",
    size: string = "M",
    quantity: number = 1
  ) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === color &&
          item.selectedSize === size
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, selectedColor: color, selectedSize: size, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleQuickAdd = (product: ProductType) => {
    const defaultColor = product.colorSwatches?.[0]?.name || "Standard";
    const defaultSize = product.sizes?.[0] || "Standard";
    handleAddToCart(product, defaultColor, defaultSize, 1);
  };

  const handleUpdateQuantity = (index: number, quantity: number) => {
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = quantity;
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleProductClick = (product: ProductType) => {
    setViewingProduct(product);
    setIsDetailOpen(true);
  };

  const handleEditProduct = (product: ProductType) => {
    setEditingProduct(product);
    setIsEditProductOpen(true);
  };

  const handleDeleteProduct = async (productId: number) => {
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "DELETE",
        headers: { "x-user-role": currentRole },
      });
      const data = await res.json();
      if (data.success) {
        fetchProducts();
      } else {
        alert(data.error || "Failed to delete product");
      }
    } catch (e) {
      console.error(e);
      alert("Error deleting product");
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isAr = lang === "ar";
  const canAddProduct = currentRole === "admin" || currentRole === "product_manager";
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div
      dir={isAr ? "rtl" : "ltr"}
      className={`min-h-screen bg-[#f6f3ee] text-[#1e1311] selection:bg-[#2b1810] selection:text-[#f6f3ee] ${
        isAr ? "font-arabic" : ""
      }`}
    >
      {/* Header */}
      <Header
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        lang={lang}
        onLangToggle={() => setLang(lang === "en" ? "ar" : "en")}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAddProduct={() => setIsAddProductOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onNavigateSection={scrollToSection}
      />

      {/* Interactive Permission Info Banner */}
      {!bannerDismissed && (
        <div className="bg-[#ede4d6] border-b border-[#ddcfbe] px-4 py-2.5 text-xs text-[#3b2720] flex items-center justify-between">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between w-full gap-2">
            <div className="flex items-center gap-2">
              <span className="p-1 rounded bg-[#2b1810] text-amber-200 text-xs">
                {currentRole === "admin" ? "👑" : currentRole === "product_manager" ? "✍️" : "🛍️"}
              </span>
              <span>
                {isAr ? (
                  <>
                    <strong>صلاحية إضافة المنتجات: </strong>
                    {canAddProduct ? (
                      <span className="text-emerald-800 font-semibold">
                        مفعلة لديك الآن ({currentRole === "admin" ? "المدير العام" : "مشرف المنتجات"}) — يمكنك إضافة وتعديل المنتجات مباشرة!
                      </span>
                    ) : (
                      <span className="text-[#6d574e]">
                        أنت بوضع المتسوق العادي (مغلقة للإضافة). بدّل الدور للأعلى للتجربة.
                      </span>
                    )}
                  </>
                ) : (
                  <>
                    <strong>Product Management Permissions: </strong>
                    {canAddProduct ? (
                      <span className="text-emerald-800 font-semibold">
                        Active ({currentRole === "admin" ? "Administrator" : "Product Manager"}) — You can add and edit products live!
                      </span>
                    ) : (
                      <span className="text-[#6d574e]">
                        Browsing as Customer (product additions restricted). Switch role in top bar.
                      </span>
                    )}
                  </>
                )}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {canAddProduct && (
                <button
                  onClick={() => setIsAddProductOpen(true)}
                  className="px-3 py-1 bg-[#2b1810] text-[#faf8f5] hover:bg-[#432b22] text-[11px] uppercase tracking-wider font-medium rounded cursor-pointer flex items-center gap-1 shadow-2xs"
                >
                  <Plus className="w-3 h-3" />
                  <span>{isAr ? "إضافة منتج جديد" : "+ Add Product"}</span>
                </button>
              )}
              <button
                onClick={() => setIsAdminOpen(true)}
                className="px-2.5 py-1 text-[11px] underline text-[#543f36] hover:text-[#2b1810] cursor-pointer"
              >
                {isAr ? "لوحة الصلاحيات" : "Permissions Hub"}
              </button>
              <button
                onClick={() => setBannerDismissed(true)}
                className="p-1 text-[#836f66] hover:text-[#2b1810] cursor-pointer"
                title="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <main>
        {/* Hero Section */}
        <Hero
          lang={lang}
          onShopNow={() => scrollToSection("products-section")}
        />

        {/* 5 Category Grid */}
        <CategoryGrid
          lang={lang}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            scrollToSection("products-section");
          }}
        />

        {/* Middle Split Banners (Sleepwear & Essentials) */}
        <SplitBanners
          lang={lang}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            scrollToSection("products-section");
          }}
        />

        {/* Featured Collection Grid */}
        <ProductSection
          products={products}
          isLoading={loading}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          currentRole={currentRole}
          lang={lang}
          onProductClick={handleProductClick}
          onQuickAdd={handleQuickAdd}
          onOpenAddProduct={() => setIsAddProductOpen(true)}
          onEditProduct={handleEditProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      </main>

      {/* Footer */}
      <Footer lang={lang} onNavigateSection={scrollToSection} />

      {/* Modals & Drawers */}
      <AddProductModal
        isOpen={isAddProductOpen}
        onClose={() => setIsAddProductOpen(false)}
        onProductCreated={() => {
          fetchProducts();
        }}
        currentRole={currentRole}
        onRequestRoleChange={(newRole) => setCurrentRole(newRole)}
        lang={lang}
      />

      <EditProductModal
        product={editingProduct}
        isOpen={isEditProductOpen}
        onClose={() => {
          setIsEditProductOpen(false);
          setEditingProduct(null);
        }}
        onProductUpdated={() => {
          fetchProducts();
        }}
        currentRole={currentRole}
        lang={lang}
      />

      <ProductDetailModal
        product={viewingProduct}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setViewingProduct(null);
        }}
        onAddToCart={(product, color, size, qty) => {
          handleAddToCart(product, color, size, qty);
          setIsDetailOpen(false);
        }}
        lang={lang}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        lang={lang}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderSuccess={() => {
          setCartItems([]);
        }}
        lang={lang}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={handleProductClick}
        lang={lang}
      />

      <AdminPanelDrawer
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        onOpenAddProduct={() => {
          setIsAdminOpen(false);
          setIsAddProductOpen(true);
        }}
        onEditProduct={(p) => {
          setIsAdminOpen(false);
          handleEditProduct(p);
        }}
        onDeleteProduct={(id) => {
          handleDeleteProduct(id);
        }}
        lang={lang}
      />
    </div>
  );
}

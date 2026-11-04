"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  Plus,
  Edit2,
  Trash2,
  ShieldCheck,
  Package,
  ShoppingBag,
  Users,
  DollarSign,
  Layers,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { ProductType, UserRole } from "@/types";

interface AdminPanelDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  products: ProductType[];
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onOpenAddProduct: () => void;
  onEditProduct: (product: ProductType) => void;
  onDeleteProduct: (productId: number) => void;
  lang: "en" | "ar";
}

interface OrderRecord {
  id: number;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  city: string;
  totalAmount: string;
  currency: string;
  status: string;
  items: Array<{ name: string; quantity: number; price: string }>;
  createdAt: string;
}

export default function AdminPanelDrawer({
  isOpen,
  onClose,
  products,
  currentRole,
  onRoleChange,
  onOpenAddProduct,
  onEditProduct,
  onDeleteProduct,
  lang,
}: AdminPanelDrawerProps) {
  const isAr = lang === "ar";
  const [activeTab, setActiveTab] = useState<"products" | "orders" | "permissions">("products");
  const [ordersList, setOrdersList] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const canAddProduct = currentRole === "admin" || currentRole === "product_manager";
  const canDeleteProduct = currentRole === "admin";

  useEffect(() => {
    if (isOpen && activeTab === "orders") {
      fetchOrders();
    }
  }, [isOpen, activeTab]);

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (data.success && data.orders) {
        setOrdersList(data.orders);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingOrders(false);
    }
  };

  if (!isOpen) return null;

  const totalStock = products.reduce((acc, p) => acc + (p.stock || 0), 0);
  const totalValuation = products.reduce(
    (acc, p) => acc + parseFloat(p.price || "0") * (p.stock || 0),
    0
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      <div className={`fixed inset-y-0 ${isAr ? "left-0" : "right-0"} max-w-full flex pl-6 sm:pl-10`}>
        <div className="w-screen max-w-3xl bg-[#f6f3ee] border-l border-[#dcd2c4] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 bg-[#2b1810] text-[#faf8f5] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-200">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif-luxury text-xl font-light tracking-wide uppercase">
                  {isAr ? "نظام إدارة المنتجات والصلاحيات" : "NOV Store Management"}
                </h2>
                <div className="flex items-center gap-2 text-xs text-[#d1c3ba] mt-0.5">
                  <span>
                    {isAr ? "الصلاحية الحالية:" : "Current Role:"}{" "}
                    <strong className="text-amber-200 uppercase">
                      {currentRole === "admin"
                        ? isAr
                          ? "المدير العام (Admin)"
                          : "Administrator"
                        : currentRole === "product_manager"
                        ? isAr
                          ? "مدير المنتجات (Product Manager)"
                          : "Product Manager"
                        : isAr
                        ? "متسوق (Shopper)"
                        : "Customer"}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1 text-[#ded3c8] hover:text-white transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-3 gap-3 p-4 sm:p-6 bg-[#ede5d8] border-b border-[#ded5c7]">
            <div className="p-3 bg-[#fdfbf8] border border-[#dcd2c4] rounded-sm">
              <div className="flex items-center justify-between text-[#826f67] text-[11px] uppercase tracking-wider">
                <span>{isAr ? "المنتجات" : "Products"}</span>
                <Package className="w-3.5 h-3.5" />
              </div>
              <div className="text-lg font-semibold text-[#2b1810] mt-1">{products.length}</div>
            </div>

            <div className="p-3 bg-[#fdfbf8] border border-[#dcd2c4] rounded-sm">
              <div className="flex items-center justify-between text-[#826f67] text-[11px] uppercase tracking-wider">
                <span>{isAr ? "إجمالي القطع" : "Total Stock"}</span>
                <Layers className="w-3.5 h-3.5" />
              </div>
              <div className="text-lg font-semibold text-[#2b1810] mt-1">{totalStock}</div>
            </div>

            <div className="p-3 bg-[#fdfbf8] border border-[#dcd2c4] rounded-sm">
              <div className="flex items-center justify-between text-[#826f67] text-[11px] uppercase tracking-wider">
                <span>{isAr ? "قيمة المخزون" : "Valuation"}</span>
                <DollarSign className="w-3.5 h-3.5" />
              </div>
              <div className="text-base font-semibold text-[#2b1810] mt-1 truncate">
                QAR {totalValuation.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="flex items-center justify-between px-6 border-b border-[#e5ddd2] bg-[#fbf9f6]">
            <div className="flex items-center space-x-6 text-xs font-medium tracking-wider uppercase">
              <button
                onClick={() => setActiveTab("products")}
                className={`py-3.5 border-b-2 transition cursor-pointer ${
                  activeTab === "products"
                    ? "border-[#2b1810] text-[#2b1810] font-semibold"
                    : "border-transparent text-[#7e6c64] hover:text-[#2b1810]"
                }`}
              >
                {isAr ? "إدارة المنتجات" : "Products Catalog"} ({products.length})
              </button>

              <button
                onClick={() => setActiveTab("orders")}
                className={`py-3.5 border-b-2 transition cursor-pointer ${
                  activeTab === "orders"
                    ? "border-[#2b1810] text-[#2b1810] font-semibold"
                    : "border-transparent text-[#7e6c64] hover:text-[#2b1810]"
                }`}
              >
                {isAr ? "الطلبات" : "Customer Orders"}
              </button>

              <button
                onClick={() => setActiveTab("permissions")}
                className={`py-3.5 border-b-2 transition cursor-pointer ${
                  activeTab === "permissions"
                    ? "border-[#2b1810] text-[#2b1810] font-semibold"
                    : "border-transparent text-[#7e6c64] hover:text-[#2b1810]"
                }`}
              >
                {isAr ? "الصلاحيات والأدوار" : "Role Permissions"}
              </button>
            </div>

            {canAddProduct && (
              <button
                onClick={onOpenAddProduct}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2b1810] text-[#faf8f5] hover:bg-[#3f271d] text-xs uppercase tracking-wider rounded font-medium transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isAr ? "+ منتج جديد" : "+ Add Product"}</span>
              </button>
            )}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {activeTab === "products" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-[#7e6c64]">
                    {isAr
                      ? "قائمة المنتجات الحالية في قاعدة البيانات، مع إمكانية التعديل والإضافة والحذف بحسب الصلاحيات."
                      : "Current database products with role-based editing, creation, and deletion."}
                  </p>
                </div>

                {products.map((p) => (
                  <div
                    key={p.id}
                    className="p-3 bg-[#fdfbf8] border border-[#e2d8cb] rounded-sm flex items-center justify-between gap-3 hover:border-[#b8a99a] transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative w-14 h-14 bg-[#ebe4d8] border border-[#d8cebf] shrink-0 overflow-hidden">
                        <Image
                          src={p.imageUrl || "/images/hoodie-product.jpg"}
                          alt={p.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-[#2b1810]">
                          {p.name}
                        </div>
                        {p.nameAr && (
                          <div className="text-[11px] text-[#7d6b63]" dir="rtl">
                            {p.nameAr}
                          </div>
                        )}
                        <div className="flex items-center gap-2 text-[10px] text-[#8c7a72] mt-0.5">
                          <span className="uppercase font-medium text-[#4d3a33]">{p.category}</span>
                          <span>•</span>
                          <span>{p.currency} {parseFloat(p.price).toFixed(0)}</span>
                          <span>•</span>
                          <span>{isAr ? `المخزون: ${p.stock}` : `Stock: ${p.stock}`}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-1.5 shrink-0">
                      {canAddProduct ? (
                        <>
                          <button
                            onClick={() => onEditProduct(p)}
                            className="p-2 text-[#5c4a43] hover:text-[#2b1810] hover:bg-[#ede5d8] rounded transition cursor-pointer"
                            title={isAr ? "تعديل المنتج" : "Edit product"}
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          {canDeleteProduct && (
                            <button
                              onClick={() => {
                                if (
                                  confirm(
                                    isAr
                                      ? `تأكيد حذف ${p.nameAr || p.name} نهائياً؟`
                                      : `Confirm permanent deletion of ${p.name}?`
                                  )
                                ) {
                                  onDeleteProduct(p.id);
                                }
                              }}
                              className="p-2 text-[#8c7870] hover:text-rose-600 hover:bg-rose-50 rounded transition cursor-pointer"
                              title={isAr ? "حذف المنتج" : "Delete product"}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </>
                      ) : (
                        <span className="text-[10px] text-[#9c8981] italic">
                          {isAr ? "للقراءة فقط" : "Read-only"}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                {loadingOrders ? (
                  <div className="py-12 text-center text-xs text-[#8c7870]">
                    {isAr ? "جاري تحميل الطلبات..." : "Loading orders..."}
                  </div>
                ) : ordersList.length === 0 ? (
                  <div className="py-16 text-center text-xs text-[#8c7870]">
                    {isAr ? "لا توجد طلبات بعد. جرّب الشراء من المتجر لتظهر هنا." : "No customer orders yet. Place a test order through the boutique to see it here."}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {ordersList.map((ord) => (
                      <div
                        key={ord.id}
                        className="p-4 bg-[#fdfbf8] border border-[#e2d8cb] rounded-sm"
                      >
                        <div className="flex items-center justify-between border-b border-[#eee7dc] pb-2 mb-2">
                          <div>
                            <span className="font-semibold text-xs tracking-wider text-[#2b1810]">
                              {ord.orderNumber}
                            </span>
                            <span className="text-[10px] text-[#8c7a72] ml-2">
                              {new Date(ord.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-[#2b1810]">
                            {ord.currency} {parseFloat(ord.totalAmount).toFixed(0)}
                          </span>
                        </div>

                        <div className="text-xs text-[#5e4b44]">
                          <strong>{ord.customerName}</strong> • {ord.customerPhone} • {ord.city}
                        </div>

                        {/* Items preview */}
                        {ord.items && Array.isArray(ord.items) && (
                          <div className="mt-2 text-[11px] text-[#7e6c64] bg-[#f7f2ea] p-2 rounded">
                            {ord.items.map((it, idx) => (
                              <div key={idx} className="flex justify-between">
                                <span>{it.quantity}x {it.name}</span>
                                <span>QAR {(parseFloat(it.price) * it.quantity).toFixed(0)}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "permissions" && (
              <div className="space-y-6">
                <div className="p-4 bg-[#ede4d7] border border-[#d8cebf] rounded-sm">
                  <h3 className="font-semibold text-xs uppercase tracking-wider text-[#2b1810] mb-1">
                    {isAr ? "جدول الصلاحيات ومستويات الوصول" : "Permissions & Access Control Matrix"}
                  </h3>
                  <p className="text-xs text-[#6e5a52] leading-relaxed">
                    {isAr
                      ? "يمكنك التبديل بين الأدوار في أي وقت لتجربة كيف تتغير الواجهة والصلاحيات الحقيقية لإضافة المنتجات."
                      : "You can switch between roles below to verify how authorization guards protect product addition and management."}
                  </p>
                </div>

                <div className="space-y-3">
                  {/* Role 1 */}
                  <div
                    onClick={() => onRoleChange("admin")}
                    className={`p-4 border rounded-sm cursor-pointer transition ${
                      currentRole === "admin"
                        ? "bg-[#faf8f5] border-[#2b1810] ring-1 ring-[#2b1810]"
                        : "bg-[#fbf9f6] border-[#dcd2c4] hover:border-[#a89689]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">👑</span>
                        <div className="font-semibold text-sm text-[#2b1810]">
                          {isAr ? "المدير العام (Administrator)" : "Administrator (Full Owner)"}
                        </div>
                      </div>
                      {currentRole === "admin" && (
                        <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-medium">
                          {isAr ? "الدور النشط" : "Active"}
                        </span>
                      )}
                    </div>
                    <ul className="mt-2 text-xs text-[#635048] space-y-1 pl-6 list-disc">
                      <li>{isAr ? "صلاحية كاملة لإضافة المنتجات فورياً" : "Permission to add new products instantly"}</li>
                      <li>{isAr ? "تعديل وحذف المنتجات وضبط الأسعار" : "Edit and delete any product"}</li>
                      <li>{isAr ? "الاطلاع على جميع طلبات العملاء والمبيعات" : "View all customer orders and metrics"}</li>
                    </ul>
                  </div>

                  {/* Role 2 */}
                  <div
                    onClick={() => onRoleChange("product_manager")}
                    className={`p-4 border rounded-sm cursor-pointer transition ${
                      currentRole === "product_manager"
                        ? "bg-[#faf8f5] border-[#2b1810] ring-1 ring-[#2b1810]"
                        : "bg-[#fbf9f6] border-[#dcd2c4] hover:border-[#a89689]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">✍️</span>
                        <div className="font-semibold text-sm text-[#2b1810]">
                          {isAr ? "مدير المنتجات (Product Manager)" : "Product Manager"}
                        </div>
                      </div>
                      {currentRole === "product_manager" && (
                        <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-medium">
                          {isAr ? "الدور النشط" : "Active"}
                        </span>
                      )}
                    </div>
                    <ul className="mt-2 text-xs text-[#635048] space-y-1 pl-6 list-disc">
                      <li>{isAr ? "صلاحية إضافة منتجات جديدة" : "Permission to add new products"}</li>
                      <li>{isAr ? "تعديل بيانات المنتجات والأسعار والمخزون" : "Edit product details, pricing and stock"}</li>
                      <li className="text-[#a4887e]">{isAr ? "محمي من حذف المنتجات الرئيسية" : "Protected from deleting key products"}</li>
                    </ul>
                  </div>

                  {/* Role 3 */}
                  <div
                    onClick={() => onRoleChange("customer")}
                    className={`p-4 border rounded-sm cursor-pointer transition ${
                      currentRole === "customer"
                        ? "bg-[#faf8f5] border-[#2b1810] ring-1 ring-[#2b1810]"
                        : "bg-[#fbf9f6] border-[#dcd2c4] hover:border-[#a89689]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">🛍️</span>
                        <div className="font-semibold text-sm text-[#2b1810]">
                          {isAr ? "متسوق / عميل (Shopper)" : "Shopper / Customer"}
                        </div>
                      </div>
                      {currentRole === "customer" && (
                        <span className="text-xs px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded font-medium">
                          {isAr ? "الدور النشط" : "Active"}
                        </span>
                      )}
                    </div>
                    <ul className="mt-2 text-xs text-[#635048] space-y-1 pl-6 list-disc">
                      <li>{isAr ? "تصفح الكتالوج والبحث والتصفية" : "Browse catalog, search, and filter"}</li>
                      <li>{isAr ? "إضافة إلى السلة وإتمام الطلب" : "Add to bag and checkout"}</li>
                      <li className="text-rose-700 font-medium">
                        {isAr ? "لا يملك صلاحية إضافة المنتجات (محظورة)" : "No permission to add products (Restricted)"}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { X, CheckCircle, ShoppingBag, Truck, Lock } from "lucide-react";
import { CartItem } from "@/types";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderSuccess: () => void;
  lang: "en" | "ar";
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onOrderSuccess,
  lang,
}: CheckoutModalProps) {
  const isAr = lang === "ar";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+974 ");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Doha");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + parseFloat(item.product.price) * item.quantity,
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const itemsPayload = cartItems.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        nameAr: item.product.nameAr,
        price: item.product.price,
        quantity: item.quantity,
        selectedColor: item.selectedColor,
        selectedSize: item.selectedSize,
      }));

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
          address,
          city,
          totalAmount: subtotal,
          items: itemsPayload,
        }),
      });

      const data = await res.json();
      if (data.success && data.order) {
        setOrderComplete(data.order.orderNumber);
        onOrderSuccess();
      } else {
        throw new Error(data.error || "Failed to submit order");
      }
    } catch (err) {
      console.error(err);
      alert(isAr ? "حدث خطأ أثناء تقديم الطلب" : "Error creating order, please try again");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#f6f3ee] border border-[#d8cdbf] shadow-2xl rounded-sm p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#6e5950] hover:text-[#2b1810] transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {orderComplete ? (
          <div className="py-10 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-800 mb-4">
              <CheckCircle className="w-10 h-10" />
            </div>
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#78645c] font-medium">
              {isAr ? "تم استلام طلبك بنجاح" : "ORDER CONFIRMED"}
            </span>
            <h3 className="font-serif-luxury text-3xl font-light text-[#2b1810] mt-1 mb-2">
              {isAr ? "شكراً لتسوقك من نوف" : "Thank you for choosing NOV"}
            </h3>
            <p className="text-xs text-[#6e5a52] max-w-xs mb-3">
              {isAr ? "رقم الطلب الخاص بك:" : "Your order reference number is:"}
            </p>
            <div className="px-4 py-2 bg-[#ece4d8] border border-[#d8cdbf] text-sm font-semibold tracking-widest text-[#2b1810] mb-6">
              {orderComplete}
            </div>
            <p className="text-xs text-[#826f67] max-w-sm mb-6 leading-relaxed">
              {isAr
                ? "سنقوم بإرسال رسالة تأكيد إلى بريدك الإلكتروني مع تفاصيل التتبع وموعد التوصيل."
                : "We have dispatched a confirmation email with live tracking details to your inbox."}
            </p>
            <button
              onClick={onClose}
              className="px-8 py-3 bg-[#2b1810] text-[#faf8f5] text-xs uppercase tracking-widest hover:bg-[#3f271d] transition cursor-pointer"
            >
              {isAr ? "العودة للمتجر" : "Back to Boutique"}
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6 border-b border-[#e5ddd2] pb-4">
              <h2 className="font-serif-luxury text-2xl font-light text-[#2b1810] tracking-wide">
                {isAr ? "إتمام الشراء السريع" : "Express Checkout"}
              </h2>
              <div className="flex items-center justify-between mt-2 text-xs text-[#7d6b63]">
                <span>{cartItems.length} {isAr ? "منتجات" : "items in bag"}</span>
                <span className="font-semibold text-[#2b1810]">
                  Total: QAR {subtotal.toFixed(0)}
                </span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                  {isAr ? "الاسم الكامل" : "Full Name *"}
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fatima Al-Kuwari"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "البريد الإلكتروني" : "Email *"}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "رقم الهاتف / الجوال" : "Phone *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="+974 5555 1234"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "عنوان التوصيل" : "Delivery Address *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Street, Villa/Apt, Zone"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                    {isAr ? "المدينة" : "City"}
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 bg-[#fdfbf7] border border-[#dcd2c4] text-xs focus:outline-none focus:border-[#2b1810]"
                  >
                    <option value="Doha">Doha (الدوحة)</option>
                    <option value="Al Wakrah">Al Wakrah (الوكرة)</option>
                    <option value="Lusail">Lusail (لوسيل)</option>
                    <option value="Al Rayyan">Al Rayyan (الريان)</option>
                    <option value="The Pearl">The Pearl (اللؤلؤة)</option>
                    <option value="Riyadh">Riyadh (الرياض)</option>
                    <option value="Dubai">Dubai (دبي)</option>
                    <option value="Kuwait City">Kuwait City (الكويت)</option>
                  </select>
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#4d3b34] mb-1 font-medium">
                  {isAr ? "طريقة الدفع" : "Payment Method"}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("cod")}
                    className={`p-3 text-left border cursor-pointer transition ${
                      paymentMethod === "cod"
                        ? "border-[#2b1810] bg-[#ede5d8] text-[#2b1810] font-medium"
                        : "border-[#dcd2c4] bg-[#fdfbf7] text-[#6d5b53]"
                    }`}
                  >
                    <div className="text-xs uppercase tracking-wider">
                      {isAr ? "الدفع عند الاستلام" : "Cash on Delivery"}
                    </div>
                    <div className="text-[10px] text-[#86736a] mt-0.5">
                      {isAr ? "نقداً أو بالبطاقة للمندوب" : "Pay at your doorstep"}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`p-3 text-left border cursor-pointer transition ${
                      paymentMethod === "card"
                        ? "border-[#2b1810] bg-[#ede5d8] text-[#2b1810] font-medium"
                        : "border-[#dcd2c4] bg-[#fdfbf7] text-[#6d5b53]"
                    }`}
                  >
                    <div className="text-xs uppercase tracking-wider">
                      {isAr ? "بطاقة بنكية / أبل باي" : "Card / Apple Pay"}
                    </div>
                    <div className="text-[10px] text-[#86736a] mt-0.5">
                      {isAr ? "دفع آمن ومعتمد" : "Encrypted payment"}
                    </div>
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#e5ddd2] flex items-center justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 border border-[#d8cebf] text-[#614e46] text-xs uppercase tracking-wider hover:bg-[#eee7dc] transition cursor-pointer"
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-[#2b1810] hover:bg-[#3f271d] text-[#faf8f5] text-xs uppercase tracking-widest font-medium transition cursor-pointer flex items-center gap-2 disabled:opacity-50"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>
                    {isSubmitting
                      ? isAr
                        ? "جاري تأكيد الطلب..."
                        : "Confirming..."
                      : isAr
                      ? `تأكيد الطلب • QAR ${subtotal.toFixed(0)}`
                      : `Place Order • QAR ${subtotal.toFixed(0)}`}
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

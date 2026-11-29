# NOV Boutique — Luxury Comfort & Loungewear (Option A: Fullstack PostgreSQL)

<p align="center">
  <strong style="font-size: 1.5rem; letter-spacing: 0.25em;">NOV — MADE TO BE YOURS</strong><br />
  <em>Option A: Fullstack Next.js (App Router) + PostgreSQL + Drizzle ORM</em>
</p>

---

## 🌟 Option A Architecture

هذا المستودع يمثل بالكامل **Option A (النسخة المتصلة مباشرة بقاعدة بيانات PostgreSQL)**:
- **Database Engine**: PostgreSQL حقيقية متصلة عبر `pg` (node-postgres)
- **ORM & Migrations**: Drizzle ORM (`drizzle-orm` + `drizzle-kit`)
- **الجداول الحقيقية**:
  - `products`: جدول المنتجات والأسعار والمخزون والتصنيفات وتدرجات الألوان.
  - `categories`: جدول التصنيفات والأقسام.
  - `orders`: جدول طلبات العملاء والمبيعات.
- **نظام الصلاحيات المتكامل**:
  - 👑 **Admin**: صلاحيات إضافة، تعديل، وحذف المنتجات والاطلاع على الطلبات.
  - ✍️ **Product Manager**: صلاحيات إضافة المنتجات وتحديث الأسعار والمخزون.
  - 🛍️ **Customer**: تصفح المتجر وإتمام الطلبات.

---

## 🚀 التشغيل والإعداد السريع

### 1. تثبيت الحزم
```bash
npm install
```

### 2. إعداد الاتصال بقاعدة البيانات
أنشئ ملف `.env` وضف رابط قاعدة بيانات PostgreSQL الخاصة بك (سواء كانت محلياً أو على Supabase / Neon / Railway / Vercel Postgres):
```env
DATABASE_URL=postgresql://username:password@hostname:5432/app_db
```

### 3. رفع المخطط وتطبيق الجداول
```bash
npx drizzle-kit push
```

### 4. تشغيل خادم التطوير
```bash
npm run dev
```

سيتم تلقائياً بذر البيانات الابتدائية الفاخرة (`seedDatabase`) في قاعدة البيانات عند أول تشغيل للمتجر!

---

## ☁️ النشر على Vercel (Deployment)

1. اربط المستودع على **Vercel**.
2. في إعدادات المشروع بـ Vercel (Environment Variables)، أضف المتغير:
   - `DATABASE_URL`: رابط قاعدة بيانات PostgreSQL الخاصة بك (مثل Neon أو Supabase).
3. اضغط **Deploy**!

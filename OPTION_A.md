# NOV — Option A (Fullstack with PostgreSQL / Neon / Supabase + In-Memory Fallback)

> **Branch: `option-a-postgresql`**

هذا الفرع يمثل **Option A**:
- يدعم الاتصال المباشر بقاعدة بيانات **PostgreSQL** عبر **Drizzle ORM**.
- في حال توفر `DATABASE_URL` (مثل Neon, Supabase, Vercel Postgres, Railway) يتم حفظ وجلب المنتجات والتصنيفات والطلبات مباشرة في PostgreSQL.
- في حال عدم تمرير `DATABASE_URL` (مثلاً أثناء الـ Build على Vercel) يعمل النظام بذكاء بسلاسة مع التخزين في الذاكرة (`fallbackData`) لتجنب أي فشل في البناء.
- يشمل نظام الصلاحيات الكامل (Admin, Product Manager, Shopper).

## التشغيل السريع:
```bash
npm install
npx drizzle-kit push   # اختياري لتحديث الجداول
npm run dev
```

للبناء:
```bash
npm run build
```

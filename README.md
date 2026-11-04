# NOV Boutique — Luxury Comfort & Loungewear E-Commerce

<p align="center">
  <strong style="font-size: 1.5rem; letter-spacing: 0.25em;">NOV — MADE TO BE YOURS</strong>
</p>

<p align="center">
  A high-end, fullstack luxury e-commerce web application inspired by quiet luxury loungewear and lifestyle aesthetics. Built with Next.js (App Router), Tailwind CSS, TypeScript, and PostgreSQL via Drizzle ORM, with full role-based permissions for adding and managing products.
</p>

---

## ✨ Features

- **Editorial Quiet Luxury Design**: Custom warm cream/linen palette (`#f6f3ee`), deep dark espresso accents (`#2b1810`), Cormorant Garamond serif typography, and bilingual support (Arabic & English).
- **Exact Layout & Visuals**:
  - Top announcement bar with active role switcher & permissions pills.
  - Hero flatlay section with editorial typography.
  - 5-category visual grid (Hoodies, Sleepwear, Caps, Bags, Accessories).
  - Split collection banners (*Sleepwear — For slower days* & *Essentials — Elevated comfort*).
  - Featured product collection matching exact product cards, swatches, and pricing in QAR.
- **Product Management & Permission System (RBAC)**:
  - 👑 **Administrator**: Full permissions to add products, edit details, delete items, and inspect customer orders.
  - ✍️ **Product Manager**: Authorized to add new items, update prices, and edit inventory.
  - 🛍️ **Customer / Shopper**: Browsing and shopping mode only (product addition restricted with helpful prompt).
- **Full Shopping Experience**:
  - Live product creation modal (`AddProductModal`) with image presets, color swatches, and sizes.
  - Live product editing modal (`EditProductModal`).
  - Slide-out Bag / Cart drawer with quantity controls.
  - Complete checkout modal with order reference generation (`NOV-XXXXXX`) stored in PostgreSQL.
  - Instant live search modal with multilingual search support.
  - Admin metrics drawer with catalog valuation, inventory counts, and order history.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Server & Client Components)
- **Language**: TypeScript
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Database**: PostgreSQL
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/) & `drizzle-kit`
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/nov-boutique.git
cd nov-boutique
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Ensure your PostgreSQL connection string is set:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/app_db
```

### 4. Push Database Schema

Push the Drizzle ORM schema to your PostgreSQL database:

```bash
npx drizzle-kit push
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Initial products and categories will seed automatically on the first visit!

---

## 📁 Project Structure

```
├── public/
│   └── images/              # Curated catalog & editorial images
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── categories/  # Category endpoints
│   │   │   ├── health/      # Health check
│   │   │   ├── orders/      # Orders placement and viewing
│   │   │   └── products/    # Product CRUD (with role validation)
│   │   ├── globals.css      # Tailwind & custom luxury typography
│   │   ├── layout.tsx       # Root layout with fonts
│   │   └── page.tsx         # Main storefront with role state
│   ├── components/
│   │   ├── AddProductModal.tsx
│   │   ├── AdminPanelDrawer.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── CategoryGrid.tsx
│   │   ├── CheckoutModal.tsx
│   │   ├── EditProductModal.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── ProductDetailModal.tsx
│   │   ├── ProductSection.tsx
│   │   ├── SearchModal.tsx
│   │   └── SplitBanners.tsx
│   ├── db/
│   │   ├── index.ts         # Database connection pool
│   │   ├── schema.ts        # Drizzle tables (products, categories, orders)
│   │   └── seed.ts          # Auto-seeder
│   └── types/
│       └── index.ts         # TypeScript definitions
├── drizzle.config.json      # Drizzle ORM configuration
├── package.json
└── tsconfig.json
```

---

## 📦 How to Push to GitHub

Run the following commands in your terminal:

```bash
git init
git add .
git commit -m "feat: complete NOV luxury e-commerce with product permissions"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

---

## 📄 License

MIT License. Designed and built with ❤️.

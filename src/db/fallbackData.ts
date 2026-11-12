import { ProductType, CategoryType } from "@/types";

export const INITIAL_CATEGORIES: CategoryType[] = [
  {
    id: 1,
    slug: "hoodies",
    name: "HOODIES",
    nameAr: "هوديات",
    imageUrl: "/images/cat-hoodies.jpg",
    displayOrder: 1,
  },
  {
    id: 2,
    slug: "sleepwear",
    name: "SLEEPWEAR",
    nameAr: "ملابس نوم",
    imageUrl: "/images/cat-sleepwear.jpg",
    displayOrder: 2,
  },
  {
    id: 3,
    slug: "caps",
    name: "CAPS",
    nameAr: "قبعات",
    imageUrl: "/images/cap.jpg",
    displayOrder: 3,
  },
  {
    id: 4,
    slug: "bags",
    name: "BAGS",
    nameAr: "حقائب",
    imageUrl: "/images/tote.jpg",
    displayOrder: 4,
  },
  {
    id: 5,
    slug: "accessories",
    name: "ACCESSORIES",
    nameAr: "إكسسوارات",
    imageUrl: "/images/scrunchie.jpg",
    displayOrder: 5,
  },
];

export const INITIAL_PRODUCTS: ProductType[] = [
  {
    id: 1,
    name: "THE EVERYDAY HOODIE",
    nameAr: "هودي يومي أساسي",
    slug: "the-everyday-hoodie",
    description: "Crafted from 480gsm ultra-heavyweight brushed French terry cotton. Featuring a double-lined hood, relaxed drop-shoulder cut, and subtle tone-on-tone NOV embroidery. Designed for effortless all-day comfort.",
    descriptionAr: "مصنوع من قطن تيري فرنسي فائق النعومة بوزن 480 غرام. يتميز بقبعة مزدوجة البطانة، وقصة مريحة مع أكتاف منسدلة، وتطريز أنيق ناعم لشعار NOV.",
    category: "Hoodies",
    categoryAr: "هوديات",
    price: "220.00",
    compareAtPrice: null,
    currency: "QAR",
    imageUrl: "/images/hoodie-product.jpg",
    additionalImages: ["/images/cat-hoodies.jpg", "/images/hero.jpg"],
    colorSwatches: [
      { name: "Cream Oatmeal", hex: "#eae4d9" },
      { name: "Deep Espresso", hex: "#2b1810" },
      { name: "Soft Grey", hex: "#c8c4be" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 35,
    isFeatured: true,
    isNewArrival: true,
    material: "100% Organic Cotton French Terry",
    careInstructions: "Machine wash cold with like colors, air dry flat.",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: 2,
    name: "CLASSIC PAJAMA SET",
    nameAr: "طقم بيجاما كلاسيكي",
    slug: "classic-pajama-set",
    description: "Breathe easy in our signature lightweight washed cotton-linen blend pajama shirt and matching drawstring shorts. Features delicate piping and mother-of-pearl finish buttons for a slow, indulgent evening.",
    descriptionAr: "استمتع براحة لا مثيل لها مع طقم البيجاما المصنوع من مزيج القطن والكتان المغسول، بأزرار أنيقة وتصميم راقٍ للأمسيات الهادئة.",
    category: "Sleepwear",
    categoryAr: "ملابس نوم",
    price: "290.00",
    compareAtPrice: null,
    currency: "QAR",
    imageUrl: "/images/pajama.jpg",
    additionalImages: ["/images/cat-sleepwear.jpg", "/images/bed-linen.jpg"],
    colorSwatches: [
      { name: "Linen Sand", hex: "#e5ded3" },
      { name: "Espresso Stripe", hex: "#3a2520" },
      { name: "Soft Chalk", hex: "#f5f2eb" },
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 24,
    isFeatured: true,
    isNewArrival: false,
    material: "70% Organic Cotton, 30% Pure Flax Linen",
    careInstructions: "Delicate cycle wash, steam lightly.",
    createdAt: "2026-01-02T00:00:00.000Z",
  },
  {
    id: 3,
    name: "SIGNATURE CAP",
    nameAr: "قبعة كلاسيكية مميزة",
    slug: "signature-cap",
    description: "Unstructured 6-panel silhouette in rich garment-dyed dark chocolate brown cotton twill. Features delicate NOV front embroidery and an antique brass adjustable rear clasp.",
    descriptionAr: "قبعة كلاسيكية بـ 6 ألواح من قماش قطن تويل فاخر باللون البني الشوكولاتي الداكن، مع تطريز راقٍ لشعار NOV وحزام خلفي بإبزيم نحاسي عتيق.",
    category: "Caps",
    categoryAr: "قبعات",
    price: "150.00",
    compareAtPrice: null,
    currency: "QAR",
    imageUrl: "/images/cap.jpg",
    additionalImages: ["/images/hero.jpg"],
    colorSwatches: [
      { name: "Dark Chocolate", hex: "#2b1810" },
      { name: "Raw Ecru", hex: "#eee8db" },
    ],
    sizes: ["One Size"],
    stock: 45,
    isFeatured: true,
    isNewArrival: true,
    material: "100% Washed Cotton Twill",
    careInstructions: "Spot clean only.",
    createdAt: "2026-01-03T00:00:00.000Z",
  },
  {
    id: 4,
    name: "DAILY TOTE BAG",
    nameAr: "حقيبة يومية من الكانفاس",
    slug: "daily-tote-bag",
    description: "Durable 16oz natural unbleached heavy cotton canvas. Reinforced shoulder straps, inner zip compartment for cards and keys, and spacious main body designed for your daily essentials, laptop, and books.",
    descriptionAr: "حقيبة يومية متينة من الكانفاس الطبيعي المعالج، مزودة بمقابض كتف معززة وجيب داخلي بسحاب، مثالية للمقتنيات اليومية واللابتوب.",
    category: "Bags",
    categoryAr: "حقائب",
    price: "220.00",
    compareAtPrice: null,
    currency: "QAR",
    imageUrl: "/images/tote.jpg",
    additionalImages: ["/images/hero.jpg"],
    colorSwatches: [
      { name: "Natural Ecru", hex: "#f0ebe1" },
      { name: "Warm Taupe", hex: "#b8a99a" },
    ],
    sizes: ["One Size"],
    stock: 30,
    isFeatured: true,
    isNewArrival: false,
    material: "100% Unbleached Heavy Canvas",
    careInstructions: "Cold hand wash, line dry in shade.",
    createdAt: "2026-01-04T00:00:00.000Z",
  },
  {
    id: 5,
    name: "SCRUNCHIE",
    nameAr: "ربطة شعر حريرية",
    slug: "scrunchie",
    description: "Crafted from pure 22-momme mulberry silk. Gentle on locks to prevent breakage, creases, and split ends while adding an understated quiet luxury accent to your hairstyle or wrist.",
    descriptionAr: "مصنوعة من حرير التوت الطبيعي النقي عيار 22 موم. لطيفة على الشعر وتمنع التكسر والتشابك، وتضفي لمسة فخامة هادئة لإطلالتك.",
    category: "Accessories",
    categoryAr: "إكسسوارات",
    price: "60.00",
    compareAtPrice: null,
    currency: "QAR",
    imageUrl: "/images/scrunchie.jpg",
    additionalImages: ["/images/bed-linen.jpg"],
    colorSwatches: [
      { name: "Champagne Beige", hex: "#dfd5c6" },
      { name: "Espresso Brown", hex: "#321d17" },
      { name: "Ivory Pearl", hex: "#faf8f5" },
    ],
    sizes: ["Standard"],
    stock: 80,
    isFeatured: true,
    isNewArrival: true,
    material: "100% Grade 6A Mulberry Silk",
    careInstructions: "Hand wash cold with gentle detergent.",
    createdAt: "2026-01-05T00:00:00.000Z",
  },
  {
    id: 6,
    name: "ELEVATED CASHMERE KNIT",
    nameAr: "كنزة كشمير فاخرة",
    slug: "elevated-cashmere-knit",
    description: "Spun from Mongolian grade-A cashmere and superfine merino wool. Luxuriously soft, temperature-regulating, and tailored with a ribbed crew neck and cuffs for effortless layering.",
    descriptionAr: "محبوكة من أرقى أنواع الكشمير المنغولي وصوف الميرينو الفائق النعومة. دفء فاخر وتصميم مثالي لجميع الفصول.",
    category: "Essentials",
    categoryAr: "أساسيات",
    price: "420.00",
    compareAtPrice: null,
    currency: "QAR",
    imageUrl: "/images/folded-knits.jpg",
    additionalImages: ["/images/hero.jpg"],
    colorSwatches: [
      { name: "Cream Cashmere", hex: "#f4eee3" },
      { name: "Oatmeal Heather", hex: "#d8cfc4" },
      { name: "Mocha Brown", hex: "#422e28" },
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 18,
    isFeatured: false,
    isNewArrival: true,
    material: "70% Fine Merino Wool, 30% Grade A Cashmere",
    careInstructions: "Dry clean or gentle hand wash cold.",
    createdAt: "2026-01-06T00:00:00.000Z",
  },
];

export interface InMemoryOrder {
  id: number;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city: string;
  country: string;
  totalAmount: string;
  currency: string;
  status: string;
  items: unknown;
  createdAt: string;
}

const globalForStore = globalThis as typeof globalThis & {
  __novInMemoryProducts?: ProductType[];
  __novInMemoryOrders?: InMemoryOrder[];
};

export const inMemoryProducts: ProductType[] =
  globalForStore.__novInMemoryProducts ?? [...INITIAL_PRODUCTS];
globalForStore.__novInMemoryProducts = inMemoryProducts;

export const inMemoryOrders: InMemoryOrder[] =
  globalForStore.__novInMemoryOrders ?? [];
globalForStore.__novInMemoryOrders = inMemoryOrders;

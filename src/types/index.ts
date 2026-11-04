export interface ProductType {
  id: number;
  name: string;
  nameAr: string;
  slug: string;
  description: string;
  descriptionAr: string;
  category: string;
  categoryAr: string;
  price: string;
  compareAtPrice?: string | null;
  currency: string;
  imageUrl: string;
  additionalImages?: string[];
  colorSwatches?: { name: string; hex: string }[];
  sizes?: string[];
  stock: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  material?: string | null;
  careInstructions?: string | null;
  createdAt: string;
}

export interface CategoryType {
  id: number;
  slug: string;
  name: string;
  nameAr: string;
  imageUrl: string;
  displayOrder: number;
}

export interface CartItem {
  product: ProductType;
  selectedColor?: string;
  selectedSize?: string;
  quantity: number;
}

export type UserRole = "admin" | "product_manager" | "customer";

export interface RolePermissions {
  canAddProduct: boolean;
  canEditProduct: boolean;
  canDeleteProduct: boolean;
  canViewOrders: boolean;
  roleLabelEn: string;
  roleLabelAr: string;
  badgeColor: string;
}

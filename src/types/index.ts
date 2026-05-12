/**
 * Product type definition for sarees and dress materials
 */
export interface Product {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  discountedPrice?: number;
  category: string;
  subCategory?: string;
  fabric: string;
  occasion: string[];
  color: string[];
  blouseIncluded: boolean;
  stockStatus: "in_stock" | "low_stock" | "out_of_stock";
  sku: string;
  featured: boolean;
  bestSeller: boolean;
  newArrival: boolean;
  images: ProductImage[];
  videoUrl?: string;
  careInstructions: string[];
  shippingInfo: string;
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Product image type
 */
export interface ProductImage {
  url: string;
  alt: string;
  isPrimary?: boolean;
}

/**
 * Category type definition
 */
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentCategoryId?: string;
  displayOrder: number;
  isActive: boolean;
  seoTitle?: string;
  seoDescription?: string;
}

/**
 * Inquiry type for customer messages
 */
export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  productId?: string;
  productName?: string;
  status: "pending" | "contacted" | "resolved" | "closed";
  source: "contact_form" | "whatsapp" | "phone" | "email" | "instagram";
  createdAt: Date;
  updatedAt: Date;
  notes?: string;
}

/**
 * Testimonial type
 */
export interface Testimonial {
  id: string;
  customerName: string;
  customerImage?: string;
  rating: number;
  comment: string;
  productId?: string;
  isVerified: boolean;
  displayedOnHomepage: boolean;
  createdAt: Date;
}

/**
 * Banner type for hero sections
 */
export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  mobileImage?: string;
  ctaText?: string;
  ctaLink?: string;
  displayOrder: number;
  isActive: boolean;
  startDate?: Date;
  endDate?: Date;
}

/**
 * Business settings type
 */
export interface BusinessSettings {
  id: string;
  businessName: string;
  tagline?: string;
  whatsappNumber: string;
  phoneNumber: string;
  email: string;
  address: {
    street?: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
  };
  socialLinks: {
    instagram?: string;
    facebook?: string;
    twitter?: string;
    youtube?: string;
    pinterest?: string;
  };
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    keywords: string[];
    ogImage?: string;
  };
  shipping: {
    freeShippingThreshold: number;
    domesticShippingCharge: number;
    internationalShipping: boolean;
  };
  policies: {
    returnPolicy?: string;
    privacyPolicy?: string;
    termsAndConditions?: string;
  };
  updatedAt: Date;
}

/**
 * User type for admin authentication
 */
export interface User {
  id: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: "admin" | "editor" | "viewer";
  createdAt: Date;
  lastLoginAt?: Date;
}

/**
 * Filter options for product catalog
 */
export interface ProductFilters {
  categories?: string[];
  fabrics?: string[];
  colors?: string[];
  occasions?: string[];
  priceMin?: number;
  priceMax?: number;
  inStock?: boolean;
  featured?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
  search?: string;
}

/**
 * Sort options for products
 */
export type ProductSortOption =
  | "newest"
  | "price_low_to_high"
  | "price_high_to_low"
  | "best_selling"
  | "name_a_to_z"
  | "name_z_to_a";

/**
 * Pagination type
 */
export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

/**
 * API Response type
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  pagination?: Pagination;
}

/**
 * Navigation item type
 */
export interface NavigationItem {
  label: string;
  href: string;
  children?: NavigationItem[];
  icon?: string;
  badge?: string;
}

/**
 * FAQ item type
 */
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  displayOrder: number;
}

/**
 * Occasion type
 */
export interface Occasion {
  id: string;
  name: string;
  slug: string;
}

/**
 * Fabric type
 */
export interface Fabric {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

/**
 * Color type
 */
export interface Color {
  id: string;
  name: string;
  hexCode: string;
}
import type { NavigationItem, Category, Fabric, Occasion } from "@/types";

/**
 * Site-wide configuration
 */
export const SITE_CONFIG = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME || "Saree Elegance",
  tagline: "Timeless Elegance in Every Drape",
  description:
    "Discover our exquisite collection of handpicked sarees, from traditional Banarasi silks to contemporary designer pieces. Celebrate tradition with timeless elegance.",
  url: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://sareeelegance.com"
  ),
  keywords: [
    "sarees online",
    "buy silk sarees",
    "Banarasi sarees",
    "Kanjivaram sarees",
    "dress materials online India",
    "ethnic wear",
    "Indian sarees",
    "designer sarees",
    "wedding sarees",
    "traditional Indian clothing",
  ],
  links: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com",
    twitter: "https://twitter.com",
  },
  ogImage: "/og-image.jpg",
};

/**
 * Contact information
 */
export const CONTACT_INFO = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210",
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+91 98765 43210",
  email: process.env.NEXT_PUBLIC_EMAIL || "contact@sareeelegance.com",
  address: {
    city: "Pune",
    state: "Maharashtra",
    country: "India",
  },
};

/**
 * Main navigation items
 */
export const MAIN_NAVIGATION: NavigationItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  {
    label: "Categories",
    href: "/shop",
    children: [
      { label: "Silk Sarees", href: "/shop/category/silk-sarees" },
      { label: "Cotton Sarees", href: "/shop/category/cotton-sarees" },
      { label: "Banarasi Sarees", href: "/shop/category/banarasi-sarees" },
      { label: "Kanjivaram Sarees", href: "/shop/category/kanjivaram-sarees" },
      { label: "Designer Sarees", href: "/shop/category/designer-sarees" },
      { label: "Dress Materials", href: "/shop/category/dress-materials" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Product categories
 */
export const CATEGORIES: Category[] = [
  {
    id: "silk-sarees",
    name: "Silk Sarees",
    slug: "silk-sarees",
    description:
      "Luxurious silk sarees perfect for weddings and special occasions",
    displayOrder: 1,
    isActive: true,
  },
  {
    id: "cotton-sarees",
    name: "Cotton Sarees",
    slug: "cotton-sarees",
    description: "Comfortable and elegant cotton sarees for everyday wear",
    displayOrder: 2,
    isActive: true,
  },
  {
    id: "banarasi-sarees",
    name: "Banarasi Sarees",
    slug: "banarasi-sarees",
    description:
      "Traditional Banarasi sarees with intricate zari work from Varanasi",
    displayOrder: 3,
    isActive: true,
  },
  {
    id: "kanjivaram-sarees",
    name: "Kanjivaram Sarees",
    slug: "kanjivaram-sarees",
    description:
      "Premium Kanjivaram silk sarees from Tamil Nadu",
    displayOrder: 4,
    isActive: true,
  },
  {
    id: "designer-sarees",
    name: "Designer Sarees",
    slug: "designer-sarees",
    description:
      "Contemporary designer sarees with modern twists on traditional styles",
    displayOrder: 5,
    isActive: true,
  },
  {
    id: "dress-materials",
    name: "Dress Materials",
    slug: "dress-materials",
    description:
      "Unstitched dress materials for custom tailoring",
    displayOrder: 6,
    isActive: true,
  },
];

/**
 * Fabric types
 */
export const FABRICS: Fabric[] = [
  { id: "silk", name: "Silk", slug: "silk", description: "Pure silk fabric" },
  { id: "cotton", name: "Cotton", slug: "cotton", description: "Soft cotton fabric" },
  { id: "georgette", name: "Georgette", slug: "georgette", description: "Light and flowy georgette" },
  { id: "chiffon", name: "Chiffon", slug: "chiffon", description: "Elegant chiffon fabric" },
  { id: "organza", name: "Organza", slug: "organza", description: "Sheer organza fabric" },
  { id: "velvet", name: "Velvet", slug: "velvet", description: "Rich velvet fabric" },
  { id: "linen", name: "Linen", slug: "linen", description: "Natural linen fabric" },
  { id: "satin", name: "Satin", slug: "satin", description: "Smooth satin finish" },
];

/**
 * Occasions
 */
export const OCCASIONS: Occasion[] = [
  { id: "wedding", name: "Wedding", slug: "wedding" },
  { id: "festival", name: "Festival", slug: "festival" },
  { id: "party", name: "Party", slug: "party" },
  { id: "casual", name: "Casual", slug: "casual" },
  { id: "office", name: "Office", slug: "office" },
  { id: "reception", name: "Reception", slug: "reception" },
  { id: "engagement", name: "Engagement", slug: "engagement" },
  { id: "daily-wear", name: "Daily Wear", slug: "daily-wear" },
];

/**
 * Price ranges for filtering
 */
export const PRICE_RANGES = [
  { label: "Under ₹2,000", min: 0, max: 2000 },
  { label: "₹2,000 - ₹5,000", min: 2000, max: 5000 },
  { label: "₹5,000 - ₹10,000", min: 5000, max: 10000 },
  { label: "₹10,000 - ₹20,000", min: 10000, max: 20000 },
  { label: "₹20,000 - ₹50,000", min: 20000, max: 50000 },
  { label: "Above ₹50,000", min: 50000, max: Infinity },
];

/**
 * Sort options
 */
export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "price_low_to_high", label: "Price: Low to High" },
  { value: "price_high_to_low", label: "Price: High to Low" },
  { value: "name_a_to_z", label: "Name: A to Z" },
  { value: "name_z_to_a", label: "Name: Z to A" },
];

/**
 * Footer links
 */
export const FOOTER_LINKS = {
  shop: [
    { label: "Silk Sarees", href: "/shop/category/silk-sarees" },
    { label: "Cotton Sarees", href: "/shop/category/cotton-sarees" },
    { label: "Banarasi Sarees", href: "/shop/category/banarasi-sarees" },
    { label: "Kanjivaram Sarees", href: "/shop/category/kanjivaram-sarees" },
    { label: "Designer Sarees", href: "/shop/category/designer-sarees" },
    { label: "Dress Materials", href: "/shop/category/dress-materials" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQs", href: "/faq" },
    { label: "Blog", href: "/blog" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
    { label: "Return Policy", href: "/return-policy" },
    { label: "Shipping Policy", href: "/shipping-policy" },
  ],
};

/**
 * Social media links
 */
export const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com",
    icon: "instagram",
  },
  {
    name: "Facebook",
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://facebook.com",
    icon: "facebook",
  },
  {
    name: "WhatsApp",
    href: `https://wa.me/${CONTACT_INFO.whatsapp}`,
    icon: "whatsapp",
  },
];

/**
 * Admin routes
 */
export const ADMIN_ROUTES = {
  dashboard: "/admin",
  products: "/admin/products",
  addProduct: "/admin/products/new",
  editProduct: "/admin/products/edit",
  categories: "/admin/categories",
  inquiries: "/admin/inquiries",
  settings: "/admin/settings",
  login: "/admin/login",
};

/**
 * Default SEO configuration
 */
export const DEFAULT_SEO = {
  titleTemplate: `%s | ${SITE_CONFIG.name}`,
  defaultTitle: `${SITE_CONFIG.name} - ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.url.href,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.name,
      },
    ],
  },
  twitter: {
    handle: "@sareeelegance",
    site: "@sareeelegance",
    cardType: "summary_large_image",
  },
};
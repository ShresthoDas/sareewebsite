import type { Product } from "@/types";

/**
 * Sample product data for demonstration
 * In production, this data would come from Firebase Firestore
 */
export const sampleProducts: Product[] = [
  {
    id: "1",
    name: "Royal Banarasi Silk Saree",
    slug: "royal-banarasi-silk-saree",
    shortDescription:
      "Exquisite Banarasi silk saree with intricate gold zari work and traditional motifs.",
    fullDescription:
      "This stunning Banarasi silk saree is a masterpiece of traditional Indian craftsmanship. Woven in Varanasi by skilled artisans, it features elaborate gold zari work with peacock and floral motifs. The rich maroon color paired with golden borders makes it perfect for weddings and grand celebrations. Each saree takes weeks to create, ensuring unparalleled quality and authenticity.",
    price: 45000,
    discountedPrice: 38250,
    category: "Banarasi Sarees",
    subCategory: "Silk",
    fabric: "Pure Silk",
    occasion: ["wedding", "reception", "festival"],
    color: ["Maroon", "Gold"],
    blouseIncluded: true,
    stockStatus: "in_stock",
    sku: "BAN-SIL-001",
    featured: true,
    bestSeller: true,
    newArrival: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
        alt: "Royal Banarasi Silk Saree - Front View",
        isPrimary: true,
      },
      {
        url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80",
        alt: "Royal Banarasi Silk Saree - Detail View",
      },
    ],
    careInstructions: [
      "Dry clean only",
      "Store in a cool, dry place",
      "Wrap in muslin cloth when not in use",
    ],
    shippingInfo:
      "Free shipping across India. Express delivery available. Ships within 2-3 business days.",
    tags: ["banarasi", "silk", "wedding", "bridal", "zari"],
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    name: "Kanjivaram Temple Border Saree",
    slug: "kanjivaram-temple-border-saree",
    shortDescription:
      "Traditional Kanjivaram silk saree with temple border design in vibrant colors.",
    fullDescription:
      "Authentic Kanjivaram silk saree from Tamil Nadu, featuring the iconic temple border design. This saree showcases the rich heritage of South Indian weaving with its contrasting border and pallu. The pure mulberry silk body is complemented by pure gold zari work, making it a timeless piece for special occasions.",
    price: 55000,
    discountedPrice: 49500,
    category: "Kanjivaram Sarees",
    subCategory: "Silk",
    fabric: "Pure Silk",
    occasion: ["wedding", "festival", "reception"],
    color: ["Green", "Gold"],
    blouseIncluded: true,
    stockStatus: "in_stock",
    sku: "KAN-SIL-002",
    featured: true,
    bestSeller: true,
    newArrival: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1585430937552-23b735770d3b?w=800&q=80",
        alt: "Kanjivaram Temple Border Saree",
        isPrimary: true,
      },
    ],
    careInstructions: [
      "Dry clean only",
      "Avoid direct sunlight",
      "Store folded with tissue paper",
    ],
    shippingInfo:
      "Free shipping across India. Insured delivery. Ships within 3-4 business days.",
    tags: ["kanjivaram", "silk", "temple border", "south indian", "traditional"],
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "3",
    name: "Elegant Cotton Chikankari Saree",
    slug: "elegant-cotton-chikankari-saree",
    shortDescription:
      "Light and breathable cotton saree with delicate Lucknowi chikankari embroidery.",
    fullDescription:
      "This beautiful cotton saree features the traditional Lucknowi chikankari embroidery, known for its intricate white-on-white work. Perfect for summer wear and casual occasions, this saree offers comfort without compromising on elegance. The lightweight fabric and delicate embroidery make it ideal for daily wear or office wear.",
    price: 4500,
    discountedPrice: 3825,
    category: "Cotton Sarees",
    subCategory: "Chikankari",
    fabric: "Cotton",
    occasion: ["casual", "office", "daily-wear"],
    color: ["White", "Off-White"],
    blouseIncluded: true,
    stockStatus: "in_stock",
    sku: "COT-CHI-003",
    featured: false,
    bestSeller: false,
    newArrival: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1583394525731-aa7849e96e64?w=800&q=80",
        alt: "Cotton Chikankari Saree",
        isPrimary: true,
      },
    ],
    careInstructions: [
      "Hand wash or gentle machine wash",
      "Iron on low heat",
      "Do not bleach",
    ],
    shippingInfo:
      "Standard shipping available. Ships within 1-2 business days.",
    tags: ["cotton", "chikankari", "casual", "summer", "lucknowi"],
    createdAt: new Date("2024-02-01"),
    updatedAt: new Date("2024-02-01"),
  },
  {
    id: "4",
    name: "Designer Georgette Saree",
    slug: "designer-georgette-saree",
    shortDescription:
      "Contemporary designer georgette saree with modern print and embellishments.",
    fullDescription:
      "A stunning fusion of traditional and contemporary design, this georgette saree features a modern abstract print with subtle sequin work. The lightweight georgette fabric drapes beautifully, making it perfect for parties and evening events. The designer blouse piece adds an extra touch of elegance.",
    price: 8900,
    discountedPrice: 7565,
    category: "Designer Sarees",
    subCategory: "Georgette",
    fabric: "Georgette",
    occasion: ["party", "reception", "engagement"],
    color: ["Blue", "Silver"],
    blouseIncluded: true,
    stockStatus: "in_stock",
    sku: "DES-GEO-004",
    featured: true,
    bestSeller: false,
    newArrival: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1617655094711-78a1f732389e?w=800&q=80",
        alt: "Designer Georgette Saree",
        isPrimary: true,
      },
    ],
    careInstructions: [
      "Dry clean recommended",
      "Store hanging to prevent creases",
      "Handle embellishments with care",
    ],
    shippingInfo:
      "Free shipping on orders above ₹5000. Ships within 2 business days.",
    tags: ["designer", "georgette", "party", "modern", "embellished"],
    createdAt: new Date("2024-02-05"),
    updatedAt: new Date("2024-02-05"),
  },
  {
    id: "5",
    name: "Traditional Silk Dress Material",
    slug: "traditional-silk-dress-material",
    shortDescription:
      "Unstitched silk dress material with matching blouse and dupatta.",
    fullDescription:
      "This exquisite unstitched dress material set includes fabric for the suit, blouse, and dupatta. Made from pure silk with intricate weaving and zari work, it allows you to create a custom-fitted outfit. Perfect for weddings and special occasions where you want a personalized fit.",
    price: 15000,
    discountedPrice: 12750,
    category: "Dress Materials",
    subCategory: "Silk",
    fabric: "Pure Silk",
    occasion: ["wedding", "festival", "reception"],
    color: ["Pink", "Gold"],
    blouseIncluded: true,
    stockStatus: "in_stock",
    sku: "DRS-SIL-005",
    featured: false,
    bestSeller: true,
    newArrival: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1518611008398-6c80162ebe71?w=800&q=80",
        alt: "Traditional Silk Dress Material",
        isPrimary: true,
      },
    ],
    careInstructions: [
      "Dry clean only",
      "Store in breathable fabric",
      "Avoid direct contact with perfumes",
    ],
    shippingInfo:
      "Free shipping across India. Ships within 2-3 business days.",
    tags: ["dress material", "silk", "unstitched", "wedding", "traditional"],
    createdAt: new Date("2024-01-20"),
    updatedAt: new Date("2024-01-20"),
  },
  {
    id: "6",
    name: "Luxury Organza Saree",
    slug: "luxury-organza-saree",
    shortDescription:
      "Premium organza saree with hand-painted details and sequin work.",
    fullDescription:
      "This luxurious organza saree features hand-painted floral motifs and delicate sequin work. The sheer texture of organza combined with the artistic hand-painting creates a unique piece that's perfect for contemporary brides and fashion-forward individuals. Each piece is one-of-a-kind due to the hand-painted nature.",
    price: 25000,
    discountedPrice: 21250,
    category: "Designer Sarees",
    subCategory: "Organza",
    fabric: "Organza",
    occasion: ["wedding", "reception", "party"],
    color: ["Peach", "Gold"],
    blouseIncluded: true,
    stockStatus: "low_stock",
    sku: "DES-ORG-006",
    featured: true,
    bestSeller: false,
    newArrival: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&q=80",
        alt: "Luxury Organza Saree",
        isPrimary: true,
      },
    ],
    careInstructions: [
      "Professional dry clean only",
      "Handle with care - delicate fabric",
      "Store in garment bag",
    ],
    shippingInfo:
      "Insured and tracked delivery. Ships within 3-4 business days.",
    tags: ["organza", "designer", "hand-painted", "luxury", "bridal"],
    createdAt: new Date("2024-02-10"),
    updatedAt: new Date("2024-02-10"),
  },
  {
    id: "7",
    name: "Classic Linen Saree",
    slug: "classic-linen-saree",
    shortDescription:
      "Minimalist linen saree perfect for professional and casual settings.",
    fullDescription:
      "Embrace understated elegance with this classic linen saree. The natural texture of linen combined with a minimalist design makes it perfect for office wear or casual outings. The breathable fabric ensures all-day comfort, while the subtle border adds a touch of sophistication.",
    price: 3500,
    discountedPrice: 2975,
    category: "Cotton Sarees",
    subCategory: "Linen",
    fabric: "Linen",
    occasion: ["office", "casual", "daily-wear"],
    color: ["Beige", "Brown"],
    blouseIncluded: true,
    stockStatus: "in_stock",
    sku: "COT-LIN-007",
    featured: false,
    bestSeller: false,
    newArrival: true,
    images: [
      {
        url: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80",
        alt: "Classic Linen Saree",
        isPrimary: true,
      },
    ],
    careInstructions: [
      "Machine wash cold",
      "Iron while slightly damp",
      "Tumble dry low",
    ],
    shippingInfo:
      "Standard shipping. Ships within 1-2 business days.",
    tags: ["linen", "minimalist", "office", "casual", "comfortable"],
    createdAt: new Date("2024-02-08"),
    updatedAt: new Date("2024-02-08"),
  },
  {
    id: "8",
    name: "Bridal Red Banarasi Saree",
    slug: "bridal-red-banarasi-saree",
    shortDescription:
      "The ultimate bridal Banarasi saree in traditional red with heavy gold zari.",
    fullDescription:
      "This magnificent bridal Banarasi saree is the epitome of traditional Indian bridal wear. The deep red color symbolizes prosperity and love, while the heavy gold zari work with intricate jaal patterns makes it a true heirloom piece. This saree is perfect for the main wedding ceremony and will be treasured for generations.",
    price: 85000,
    discountedPrice: 76500,
    category: "Banarasi Sarees",
    subCategory: "Bridal",
    fabric: "Pure Silk",
    occasion: ["wedding", "bridal"],
    color: ["Red", "Gold"],
    blouseIncluded: true,
    stockStatus: "in_stock",
    sku: "BAN-BRI-008",
    featured: true,
    bestSeller: true,
    newArrival: false,
    images: [
      {
        url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
        alt: "Bridal Red Banarasi Saree",
        isPrimary: true,
      },
    ],
    careInstructions: [
      "Professional dry clean only",
      "Store in acid-free tissue",
      "Handle zari work with care",
    ],
    shippingInfo:
      "Premium insured delivery with signature required. Ships within 5-7 business days.",
    tags: ["banarasi", "bridal", "red", "wedding", "heavy zari", "traditional"],
    createdAt: new Date("2024-01-05"),
    updatedAt: new Date("2024-01-05"),
  },
];

/**
 * Get product by slug
 */
export function getProductBySlug(slug: string): Product | undefined {
  return sampleProducts.find((product) => product.slug === slug);
}

/**
 * Get products by category
 */
export function getProductsByCategory(category: string): Product[] {
  return sampleProducts.filter(
    (product) =>
      product.category.toLowerCase().replace(/\s+/g, "-") ===
      category.toLowerCase()
  );
}

/**
 * Get featured products
 */
export function getFeaturedProducts(): Product[] {
  return sampleProducts.filter((product) => product.featured);
}

/**
 * Get new arrivals
 */
export function getNewArrivals(limit?: number): Product[] {
  const newArrivals = sampleProducts.filter((product) => product.newArrival);
  return limit ? newArrivals.slice(0, limit) : newArrivals;
}

/**
 * Get best sellers
 */
export function getBestSellers(): Product[] {
  return sampleProducts.filter((product) => product.bestSeller);
}

/**
 * Search products
 */
export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return sampleProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(lowerQuery) ||
      product.shortDescription.toLowerCase().includes(lowerQuery) ||
      product.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
  );
}
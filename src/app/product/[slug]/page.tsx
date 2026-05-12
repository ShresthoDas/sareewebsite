import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  MessageCircle,
  Phone,
  Heart,
  Shield,
  Truck,
  RotateCcw,
  Check,
  X,
  Star,
  ArrowLeft,
  Share2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/products/product-card";
import { getProductBySlug, sampleProducts, getProductsByCategory } from "@/data/sample-products";
import { formatPrice, calculateDiscount, getWhatsAppUrl } from "@/lib/utils";
import { CONTACT_INFO } from "@/lib/constants";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const slug = (await params).slug;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.seoTitle || product.name,
    description:
      product.seoDescription || product.shortDescription,
    openGraph: {
      title: product.seoTitle || product.name,
      description:
        product.seoDescription || product.shortDescription,
      images: product.images.map((img) => ({
        url: img.url,
        alt: img.alt,
      })),
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const slug = (await params).slug;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const discount = product.discountedPrice
    ? calculateDiscount(product.price, product.discountedPrice)
    : 0;

  const whatsappMessage = `Hello, I'm interested in the saree: ${product.name}. Could you please share more details about this product?`;
  const whatsappUrl = getWhatsAppUrl(CONTACT_INFO.whatsapp, whatsappMessage);

  const relatedProducts = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/shop"
              className="hover:text-primary transition-colors"
            >
              Shop
            </Link>
            <span>/</span>
            <Link
              href={`/shop/category/${product.category.toLowerCase().replace(/\s+/g, "-")}`}
              className="hover:text-primary transition-colors"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Product Details */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Image Gallery */}
            <div className="relative">
              <div className="relative aspect-[3/4] lg:aspect-auto lg:h-full">
                {product.images[0] && (
                  <Image
                    src={product.images[0].url}
                    alt={product.images[0].alt || product.name}
                    fill
                    className="object-cover"
                    priority
                  />
                )}
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.newArrival && (
                    <Badge className="bg-blue-600 text-white">New</Badge>
                  )}
                  {product.bestSeller && (
                    <Badge variant="gold">Best Seller</Badge>
                  )}
                  {discount > 0 && (
                    <Badge variant="destructive">-{discount}%</Badge>
                  )}
                </div>
                {product.stockStatus === "out_of_stock" && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Badge variant="destructive" className="text-lg px-6 py-3">
                      Out of Stock
                    </Badge>
                  </div>
                )}
              </div>

              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="flex gap-2 p-4 overflow-x-auto">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden border-2 border-transparent hover:border-primary transition-colors"
                    >
                      <Image
                        src={image.url}
                        alt={image.alt}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-6 lg:p-8 lg:pt-12">
              <p className="text-sm text-primary font-medium uppercase tracking-wider mb-2">
                {product.category}
              </p>

              <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl font-bold text-primary">
                  {formatPrice(product.discountedPrice || product.price)}
                </span>
                {product.discountedPrice && (
                  <>
                    <span className="text-xl text-muted-foreground line-through">
                      {formatPrice(product.price)}
                    </span>
                    <Badge variant="destructive">-{discount}%</Badge>
                  </>
                )}
              </div>

              {/* Short Description */}
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {product.shortDescription}
              </p>

              {/* Action Buttons */}
              <div className="space-y-4 mb-8">
                <Button
                  variant="gold"
                  size="xl"
                  className="w-full"
                  asChild
                >
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Inquire on WhatsApp
                  </a>
                </Button>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1"
                    asChild
                  >
                    <a href={`tel:${CONTACT_INFO.phone}`}>
                      <Phone className="h-4 w-4" />
                      Call Now
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1"
                  >
                    <Heart className="h-4 w-4" />
                    Save
                  </Button>
                </div>
              </div>

              {/* Product Specifications */}
              <div className="border-t pt-6 space-y-4">
                <h3 className="font-heading text-lg font-semibold mb-4">
                  Product Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Fabric</p>
                    <p className="font-medium">{product.fabric}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">SKU</p>
                    <p className="font-medium">{product.sku}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Blouse</p>
                    <p className="font-medium">
                      {product.blouseIncluded ? "Included" : "Not Included"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Stock Status</p>
                    <p className="font-medium">
                      {product.stockStatus === "in_stock" ? (
                        <span className="flex items-center gap-1 text-green-600">
                          <Check className="h-4 w-4" />
                          In Stock
                        </span>
                      ) : product.stockStatus === "low_stock" ? (
                        <span className="flex items-center gap-1 text-yellow-600">
                          <X className="h-4 w-4" />
                          Low Stock
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-red-600">
                          <X className="h-4 w-4" />
                          Out of Stock
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Colors</p>
                  <div className="flex flex-wrap gap-2">
                    {product.color.map((color) => (
                      <Badge key={color} variant="outline">
                        {color}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Occasion */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Perfect for
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.occasion.map((occ) => (
                      <Badge key={occ} variant="gold">
                        {occ.charAt(0).toUpperCase() + occ.slice(1)}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag) => (
                      <Badge key={tag} variant="default" className="bg-gray-100 text-gray-700">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full Description */}
        <div className="bg-white rounded-2xl shadow-lg p-6 lg:p-8 mt-8">
          <h2 className="font-heading text-2xl font-semibold mb-4">
            Description
          </h2>
          <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
            {product.fullDescription}
          </p>
        </div>

        {/* Shipping & Care */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
          {/* Shipping Info */}
          <div className="bg-white rounded-2xl shadow-lg p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-full">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold">
                Shipping Information
              </h3>
            </div>
            <p className="text-muted-foreground">{product.shippingInfo}</p>
          </div>

          {/* Care Instructions */}
          <div className="bg-white rounded-2xl shadow-lg p-6 lg:p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded-full">
                <RotateCcw className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-heading text-xl font-semibold">
                Care Instructions
              </h3>
            </div>
            <ul className="space-y-2">
              {product.careInstructions.map((instruction, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2 text-muted-foreground"
                >
                  <Check className="h-4 w-4 text-green-600 mt-1" />
                  <span>{instruction}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="bg-white rounded-2xl shadow-lg p-6 lg:p-8 mt-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-100 flex items-center justify-center">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <p className="font-semibold text-sm">Authentic Products</p>
              <p className="text-xs text-muted-foreground mt-1">
                100% genuine
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-blue-100 flex items-center justify-center">
                <Truck className="h-6 w-6 text-blue-600" />
              </div>
              <p className="font-semibold text-sm">Free Shipping</p>
              <p className="text-xs text-muted-foreground mt-1">
                All over India
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-purple-100 flex items-center justify-center">
                <RotateCcw className="h-6 w-6 text-purple-600" />
              </div>
              <p className="font-semibold text-sm">Easy Returns</p>
              <p className="text-xs text-muted-foreground mt-1">
                7-day return policy
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-secondary/20 flex items-center justify-center">
                <MessageCircle className="h-6 w-6 text-secondary-dark" />
              </div>
              <p className="font-semibold text-sm">24/7 Support</p>
              <p className="text-xs text-muted-foreground mt-1">
                WhatsApp assistance
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="font-heading text-3xl font-bold mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
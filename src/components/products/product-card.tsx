"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Eye,
  Heart,
} from "lucide-react";

import { cn, formatPrice, calculateDiscount, getWhatsAppUrl, getProductInquiryMessage } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { Product } from "@/types";
import { CONTACT_INFO } from "@/lib/constants";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "featured" | "horizontal";
}

export function ProductCard({ product, variant = "default" }: ProductCardProps) {
  const discount = product.discountedPrice
    ? calculateDiscount(product.price, product.discountedPrice)
    : 0;

  const productUrl = typeof window !== "undefined" ? window.location.href : "";
  const whatsappMessage = getProductInquiryMessage(product.name, productUrl);
  const whatsappUrl = getWhatsAppUrl(CONTACT_INFO.whatsapp, whatsappMessage);

  const displayPrice = product.discountedPrice || product.price;
  const primaryImage = product.images.find((img) => img.isPrimary) || product.images[0];

  if (variant === "horizontal") {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        <Card className="overflow-hidden group">
          <div className="flex gap-4 p-4">
            {/* Image */}
            <div className="relative w-32 h-40 flex-shrink-0 rounded-lg overflow-hidden">
              {primaryImage ? (
                <Image
                  src={primaryImage.url}
                  alt={primaryImage.alt || product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400 text-xs">No Image</span>
                </div>
              )}
              {discount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute top-2 left-2 text-xs"
                >
                  -{discount}%
                </Badge>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <Link href={`/product/${product.slug}`}>
                  <h3 className="font-heading font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {product.shortDescription}
                </p>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-primary">
                    {formatPrice(displayPrice)}
                  </span>
                  {product.discountedPrice && (
                    <span className="text-sm text-muted-foreground line-through">
                      {formatPrice(product.price)}
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="gold"
                    size="sm"
                    asChild
                  >
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-3 w-3 mr-1" />
                      Inquire
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group"
    >
      <Card className="overflow-hidden h-full flex flex-col">
        {/* Image Container */}
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
          {primaryImage ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt || product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-gray-400">No Image</span>
            </div>
          )}

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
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

          {/* Quick Actions Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/60 to-transparent">
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                asChild
                className="flex-1"
              >
                <Link href={`/product/${product.slug}`}>
                  <Eye className="h-4 w-4 mr-1" />
                  Quick View
                </Link>
              </Button>
              <Button
                variant="gold"
                size="sm"
                asChild
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          {/* Wishlist Button */}
          <button
            className="absolute top-3 right-3 p-2 bg-white/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white"
            aria-label="Add to wishlist"
          >
            <Heart className="h-4 w-4 text-gray-700 hover:text-primary transition-colors" />
          </button>
        </div>

        {/* Content */}
        <CardContent className="p-4 flex-1 flex flex-col">
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
            {product.category}
          </p>
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-heading font-semibold text-base text-foreground group-hover:text-primary transition-colors line-clamp-2 min-h-[2.5rem]">
              {product.name}
            </h3>
          </Link>

          <div className="mt-auto pt-3">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-lg text-primary">
                {formatPrice(displayPrice)}
              </span>
              {product.discountedPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
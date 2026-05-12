import type { Metadata } from "next";
import { Suspense } from "react";
import {
  SlidersHorizontal,
  Grid,
  List,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProductCard } from "@/components/products/product-card";
import { sampleProducts, searchProducts } from "@/data/sample-products";
import { CATEGORIES, FABRICS, OCCASIONS, PRICE_RANGES, SORT_OPTIONS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Explore our exquisite collection of sarees, from traditional Banarasi silks to contemporary designer pieces.",
};

interface ShopPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    fabric?: string;
    occasion?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    page?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const query = params.q || "";
  const category = params.category || "";
  const fabric = params.fabric || "";
  const occasion = params.occasion || "";
  const minPrice = params.minPrice ? parseInt(params.minPrice) : undefined;
  const maxPrice = params.maxPrice ? parseInt(params.maxPrice) : undefined;
  const sort = params.sort || "newest";
  const page = parseInt(params.page || "1");
  const limit = 12;

  // Filter products
  let filteredProducts = sampleProducts.filter((product) => {
    // Search query
    if (query) {
      const matchesSearch =
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.shortDescription.toLowerCase().includes(query.toLowerCase()) ||
        product.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()));
      if (!matchesSearch) return false;
    }

    // Category filter
    if (category) {
      const categorySlug = product.category.toLowerCase().replace(/\s+/g, "-");
      if (categorySlug !== category.toLowerCase()) return false;
    }

    // Fabric filter
    if (fabric) {
      if (product.fabric.toLowerCase() !== fabric.toLowerCase()) return false;
    }

    // Occasion filter
    if (occasion) {
      if (!product.occasion.includes(occasion.toLowerCase())) return false;
    }

    // Price filter
    if (minPrice !== undefined && product.price < minPrice) return false;
    if (maxPrice !== undefined && product.price > maxPrice) return false;

    return true;
  });

  // Sort products
  filteredProducts = [...filteredProducts].sort((a, b) => {
    switch (sort) {
      case "price_low_to_high":
        return (a.discountedPrice || a.price) - (b.discountedPrice || b.price);
      case "price_high_to_low":
        return (b.discountedPrice || b.price) - (a.discountedPrice || a.price);
      case "name_a_to_z":
        return a.name.localeCompare(b.name);
      case "name_z_to_a":
        return b.name.localeCompare(a.name);
      case "newest":
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  // Pagination
  const totalProducts = filteredProducts.length;
  const totalPages = Math.ceil(totalProducts / limit);
  const paginatedProducts = filteredProducts.slice((page - 1) * limit, page * limit);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Shop Our Collection
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Discover our curated selection of premium sarees, each piece crafted
            with love and tradition.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading text-xl font-semibold flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5" />
                  Filters
                </h2>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Search</label>
                <Input
                  type="text"
                  placeholder="Search sarees..."
                  name="q"
                  defaultValue={query}
                  className="w-full"
                />
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Category</label>
                <Select name="category" defaultValue={category}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Categories</SelectItem>
                    {CATEGORIES.map((cat) => (
                      <SelectItem key={cat.id} value={cat.slug}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Fabric */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Fabric</label>
                <Select name="fabric" defaultValue={fabric}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Fabrics" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Fabrics</SelectItem>
                    {FABRICS.map((fab) => (
                      <SelectItem key={fab.id} value={fab.slug}>
                        {fab.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Occasion */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Occasion</label>
                <Select name="occasion" defaultValue={occasion}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Occasions" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All Occasions</SelectItem>
                    {OCCASIONS.map((occ) => (
                      <SelectItem key={occ.id} value={occ.slug}>
                        {occ.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Price Range</label>
                <div className="space-y-2">
                  {PRICE_RANGES.map((range, index) => (
                    <label
                      key={index}
                      className="flex items-center cursor-pointer hover:text-primary transition-colors"
                    >
                      <input
                        type="radio"
                        name="priceRange"
                        value={`${range.min}-${range.max === Infinity ? "" : range.max}`}
                        className="mr-2"
                      />
                      <span className="text-sm">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <Button type="submit" className="w-full" variant="gold">
                Apply Filters
              </Button>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p className="text-sm text-muted-foreground">
                Showing {paginatedProducts.length} of {totalProducts} products
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Sort by:</span>
                  <Select name="sort" defaultValue={sort}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {SORT_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products */}
            {paginatedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <h3 className="font-heading text-2xl font-semibold mb-4">
                  No products found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search terms.
                </p>
                <Button variant="outline">Clear All Filters</Button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={page <= 1}
                  >
                    Previous
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <Button
                      key={pageNum}
                      variant={pageNum === page ? "default" : "outline"}
                      size="icon"
                      className="w-10"
                    >
                      {pageNum}
                    </Button>
                  ))}
                  <Button
                    variant="outline"
                    size="icon"
                    disabled={page >= totalPages}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
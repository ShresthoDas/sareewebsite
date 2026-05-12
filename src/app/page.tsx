import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Truck,
  Shield,
  Heart,
  Phone,
  ArrowRight,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { CATEGORIES, CONTACT_INFO, SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";
import { sampleProducts } from "@/data/sample-products";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover our exquisite collection of handpicked sarees, from traditional Banarasi silks to contemporary designer pieces.",
};

const features = [
  {
    icon: Shield,
    title: "Authentic Fabrics",
    description:
      "100% genuine silk, cotton, and traditional fabrics sourced directly from weavers.",
  },
  {
    icon: Heart,
    title: "Premium Quality",
    description:
      "Each saree is carefully inspected for superior craftsmanship and finish.",
  },
  {
    icon: Truck,
    title: "Pan India Delivery",
    description:
      "Safe and secure delivery across India with express shipping options.",
  },
  {
    icon: Phone,
    title: "Personalized Assistance",
    description:
      "Expert guidance for selecting the perfect saree for your occasion.",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    comment:
      "The Kanjivaram saree I purchased was absolutely stunning! The quality exceeded my expectations and the customer service was exceptional.",
    rating: 5,
    location: "Mumbai",
  },
  {
    name: "Ananya Reddy",
    comment:
      "Beautiful collection of Banarasi sarees. The zari work is exquisite and the delivery was prompt. Highly recommended!",
    rating: 5,
    location: "Hyderabad",
  },
  {
    name: "Meera Iyer",
    comment:
      "I've been a customer for 2 years now. The authenticity and variety they offer is unmatched. My go-to store for all ethnic wear.",
    rating: 5,
    location: "Chennai",
  },
];

const newArrivals = sampleProducts.filter((p) => p.newArrival).slice(0, 4);
const bestSellers = sampleProducts.filter((p) => p.bestSeller).slice(0, 4);
const featuredProducts = sampleProducts.filter((p) => p.featured).slice(0, 4);

export default function HomePage() {
  const whatsappUrl = getWhatsAppUrl(
    CONTACT_INFO.whatsapp,
    "Hello, I'm interested in exploring your saree collection."
  );

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1920&q=80"
            alt="Luxury Saree Collection"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-2xl">
            <p className="text-secondary text-lg md:text-xl font-medium mb-4 tracking-wider uppercase animate-fade-in">
              Premium Ethnic Wear
            </p>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6 leading-tight animate-fade-in-up">
              Timeless Elegance in Every Drape
            </h1>
            <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-lg animate-fade-in-up">
              Discover our exquisite collection of handpicked sarees, from
              traditional Banarasi silks to contemporary designer pieces.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in-up">
              <Button variant="gold" size="lg" asChild>
                <Link href="/shop">
                  Explore Collection
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary"
                asChild
              >
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Shop by Category
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our curated collection of exquisite sarees, each telling a
              story of tradition and craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {CATEGORIES.map((category, index) => (
              <Link
                key={category.id}
                href={`/shop/category/${category.slug}`}
                className="group"
              >
                <div className="relative aspect-square rounded-xl overflow-hidden mb-4 shadow-md">
                  <Image
                    src={`https://images.unsplash.com/photo-${
                      [
                        "1599643478518-a784e5dc4c8f",
                        "1583394525731-aa7849e96e64",
                        "1617655094711-78a1f732389e",
                        "1585430937552-23b735770d3b",
                        "1610030469983-98e550d6193c",
                        "1518611008398-6c80162ebe71",
                      ][index]
                    }?w=400&q=80`}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-center group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                New Arrivals
              </h2>
              <p className="text-muted-foreground max-w-md">
                Fresh additions to our collection. Be the first to own these
                stunning pieces.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/shop?sort=newest">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Best Sellers
              </h2>
              <p className="text-muted-foreground max-w-md">
                Our most loved sarees, cherished by customers across India.
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/shop?sort=best_selling">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Why Choose Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We are committed to delivering excellence in every aspect of your
              shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Collection Banner */}
      <section className="relative py-32">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1558655146-d09347e92766?w=1920&q=80"
            alt="Featured Collection"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6">
            Wedding Season Special
          </h2>
          <p className="text-white/90 text-xl max-w-2xl mx-auto mb-8">
            Discover our exclusive bridal collection featuring the finest silks,
            intricate zari work, and timeless designs.
          </p>
          <Button variant="gold" size="xl" asChild>
            <Link href="/shop/category/silk-sarees">
              Shop Bridal Collection
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              What Our Customers Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it. Here's what our valued
              customers have to say.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-secondary text-secondary"
                    />
                  ))}
                </div>
                <p className="text-foreground mb-6 italic">
                  &ldquo;{testimonial.comment}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-semibold text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Follow Us on Instagram
            </h2>
            <p className="text-muted-foreground">
              @sareeelegance — Join our community of saree lovers
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="relative aspect-square group overflow-hidden rounded-lg"
              >
                <Image
                  src={`https://images.unsplash.com/photo-${
                    [
                      "1599643478518-a784e5dc4c8f",
                      "1617655094711-78a1f732389e",
                      "1585430937552-23b735770d3b",
                      "1610030469983-98e550d6193c",
                      "1518611008398-6c80162ebe71",
                      "1583394525731-aa7849e96e64",
                    ][item - 1]
                  }?w=400&q=80`}
                  alt={`Instagram post ${item}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <svg
                    className="h-8 w-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
            Need Help Choosing?
          </h2>
          <p className="text-white/90 text-xl max-w-2xl mx-auto mb-8">
            Our experts are here to help you find the perfect saree for your
            special occasion. Get personalized recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="gold"
              size="xl"
              asChild
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="border-white text-white hover:bg-white hover:text-primary"
              asChild
            >
              <a href={`tel:${CONTACT_INFO.phone}`}>
                Call {CONTACT_INFO.phone}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Award,
  Users,
  Leaf,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { CONTACT_INFO, SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about our journey, our passion for Indian handlooms, and our commitment to providing authentic sarees.",
};

const values = [
  {
    icon: Heart,
    title: "Passion for Craftsmanship",
    description:
      "We are deeply passionate about preserving India's rich textile heritage and supporting the skilled artisans who create these masterpieces.",
  },
  {
    icon: Award,
    title: "Commitment to Quality",
    description:
      "Every saree in our collection is carefully handpicked and inspected to ensure it meets our stringent quality standards.",
  },
  {
    icon: Users,
    title: "Customer First",
    description:
      "Your satisfaction is our priority. We provide personalized assistance to help you find the perfect saree for every occasion.",
  },
  {
    icon: Leaf,
    title: "Sustainable Fashion",
    description:
      "We promote sustainable fashion by supporting handloom weaving and traditional crafts that have minimal environmental impact.",
  },
];

const stats = [
  { value: "500+", label: "Happy Customers" },
  { value: "1000+", label: "Sarees Sold" },
  { value: "50+", label: "Artisan Partners" },
  { value: "25+", label: "Cities Delivered" },
];

export default function AboutPage() {
  const whatsappUrl = getWhatsAppUrl(
    CONTACT_INFO.whatsapp,
    "Hello, I'd like to learn more about your brand."
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1518611008398-6c80162ebe71?w=1920&q=80"
            alt="About Saree Elegance"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6">
              Our Story
            </h1>
            <p className="text-gray-200 text-lg md:text-xl max-w-lg">
              Celebrating the timeless beauty of Indian handlooms and the
              artisans who weave magic into every thread.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
                Preserving Tradition, One Saree at a Time
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  {SITE_CONFIG.name} was born from a deep love for India's
                  rich textile heritage. We believe that every saree tells a
                  story - of the weaver, their craft, and the culture that
                  inspired it.
                </p>
                <p>
                  Our journey began with a simple mission: to bridge the gap
                  between India's master weavers and saree enthusiasts who
                  appreciate authentic craftsmanship. We work directly with
                  skilled artisans from Varanasi, Kanchipuram, Lucknow, and
                  other traditional weaving centers.
                </p>
                <p>
                  By eliminating middlemen, we ensure fair compensation for our
                  artisans while offering you genuine, high-quality sarees at
                  the best prices.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80"
                alt="Handloom weaving"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <p className="font-heading text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </p>
                <p className="text-white/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Our Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do, from how we source
              our products to how we serve our customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
            Ready to Find Your Perfect Saree?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Let us help you discover the saree that speaks to your heart.
            Browse our collection or chat with our experts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="default" size="xl" asChild>
              <Link href="/shop">
                Explore Collection
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="gold" size="xl" asChild>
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
      </section>
    </div>
  );
}
"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Search,
  MessageCircle,
  ChevronDown,
} from "lucide-react";

import { cn, getWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  MAIN_NAVIGATION,
  CONTACT_INFO,
  SITE_CONFIG,
} from "@/lib/constants";

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<string | null>(null);
  const pathname = usePathname();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  React.useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const whatsappUrl = getWhatsAppUrl(
    CONTACT_INFO.whatsapp,
    `Hello, I'm interested in your saree collection.`
  );

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2"
          >
            <span
              className={cn(
                "font-heading text-2xl font-bold transition-colors duration-300",
                isScrolled
                  ? "text-primary"
                  : "text-white"
              )}
            >
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {MAIN_NAVIGATION.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-1 text-sm font-medium transition-colors duration-200",
                    isScrolled
                      ? "text-foreground hover:text-primary"
                      : "text-white/90 hover:text-white",
                    pathname === item.href && "text-primary"
                  )}
                >
                  <span>{item.label}</span>
                  {item.children && (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Link>

                {/* Dropdown Menu */}
                {item.children && activeDropdown === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2"
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-accent hover:text-primary transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className={cn(
                isScrolled
                  ? "text-foreground hover:text-primary"
                  : "text-white hover:bg-white/20"
              )}
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="gold"
              size="default"
              asChild
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "lg:hidden",
                  isScrolled
                    ? "text-foreground"
                    : "text-white"
                )}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                {/* Mobile Logo */}
                <div className="pb-6 border-b">
                  <Link
                    href="/"
                    className="font-heading text-2xl font-bold text-primary"
                  >
                    {SITE_CONFIG.name}
                  </Link>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex-1 py-6 overflow-y-auto">
                  {MAIN_NAVIGATION.map((item) => (
                    <div key={item.label} className="mb-4">
                      <Link
                        href={item.href}
                        className="flex items-center justify-between py-3 text-lg font-medium text-foreground hover:text-primary transition-colors"
                        onClick={() => {
                          if (!item.children) {
                            setMobileMenuOpen(false);
                          }
                        }}
                      >
                        <span>{item.label}</span>
                        {item.children && (
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 transition-transform duration-200",
                              activeDropdown === item.label && "rotate-180"
                            )}
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveDropdown(
                                activeDropdown === item.label ? null : item.label
                              );
                            }}
                          />
                        )}
                      </Link>

                      {/* Mobile Dropdown */}
                      {item.children && activeDropdown === item.label && (
                        <div className="pl-4 mt-2 space-y-2">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className="block py-2 text-base text-muted-foreground hover:text-primary transition-colors"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>

                {/* Mobile Actions */}
                <div className="pt-6 border-t space-y-4">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                  >
                    <Search className="h-4 w-4 mr-2" />
                    Search Sarees
                  </Button>
                  <Button
                    variant="gold"
                    className="w-full"
                    asChild
                  >
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Chat on WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
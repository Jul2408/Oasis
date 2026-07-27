"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X, Heart } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Accueil", path: "/" },
  { name: "À propos", path: "/a-propos" },
  { name: "Programmes", path: "/programmes" },
  { name: "Réalisations", path: "/realisations" },
  { name: "Actualités", path: "/actualites" },
  { name: "Transparence", path: "/transparence" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        isScrolled
          ? "bg-white shadow-[0_2px_20px_rgba(27,42,140,0.12)] backdrop-blur-md"
          : "bg-ofe-blue-deep/80 backdrop-blur-md"
      )}
    >
      <div className="max-w-container-max mx-auto px-gutter">
        {/* 3-column grid: logo | menu | cta */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center h-16 md:h-20">

          {/* Logo — far left with negative margin to hug the edge */}
          <Link href="/" className="flex-shrink-0 flex items-center -ml-6 lg:-ml-8">
            <div className="relative flex items-center justify-center h-12 py-1.5">
              <Image
                src="/logo.png"
                alt="Oasis Flamme d'Espérance"
                height={48}
                width={120}
                className="h-10 md:h-11 w-auto object-contain transition-all duration-300"
                style={{ width: "auto", height: "auto" }}
                priority
              />
            </div>
          </Link>

          {/* Desktop nav — perfectly centered in the middle column */}
          <div className="hidden lg:flex items-center justify-center gap-1 xl:gap-1.5">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={cn(
                    "text-sm font-semibold px-3 py-2 rounded-lg transition-all duration-200 whitespace-nowrap",
                    isScrolled
                      ? isActive
                        ? "text-ofe-blue bg-ofe-blue-muted"
                        : "text-gray-600 hover:text-ofe-blue hover:bg-ofe-blue-muted"
                      : isActive
                      ? "text-white bg-white/15"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile: empty center */}
          <div className="lg:hidden" />

          {/* CTA — far right */}
          <div className="flex items-center gap-2 lg:gap-3 justify-end">
            <Link
              href="/devenir-volontaire"
              className={cn(
                "hidden lg:inline-flex text-sm font-semibold px-4 py-2 rounded-full border transition-all",
                isScrolled
                  ? "border-ofe-blue text-ofe-blue hover:bg-ofe-blue hover:text-white"
                  : "border-white/50 text-white hover:bg-white hover:text-ofe-blue"
              )}
            >
              Devenir bénévole
            </Link>
            <Link
              href="/faire-un-don"
              className="hidden lg:inline-flex btn-primary text-sm py-2.5 px-5 shadow-ofe-pink/30"
            >
              <Heart className="w-4 h-4 fill-current" />
              Faire un don
            </Link>

            {/* Mobile hamburger */}
            <button
              className={cn(
                "lg:hidden p-2 rounded-lg transition-colors",
                isScrolled ? "text-ofe-blue hover:bg-ofe-blue-muted" : "text-white hover:bg-white/10"
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="max-w-container-max mx-auto px-gutter py-4 space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "block text-sm font-semibold px-4 py-3 rounded-xl transition-colors",
                    isActive
                      ? "text-ofe-blue bg-ofe-blue-muted"
                      : "text-gray-600 hover:text-ofe-blue hover:bg-gray-50"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
            <div className="pt-3 mt-3 border-t border-gray-100 space-y-2">
              <Link
                href="/devenir-volontaire"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-center text-sm font-semibold py-3 rounded-full border border-ofe-blue text-ofe-blue"
              >
                Devenir bénévole
              </Link>
              <Link
                href="/faire-un-don"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary w-full justify-center py-3"
              >
                <Heart className="w-4 h-4 fill-current" />
                Faire un don
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

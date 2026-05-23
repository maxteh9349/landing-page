"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import type { BrandContent } from "@/types/content";

export default function Navbar({ brand }: { brand: BrandContent }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0f3d21] shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo + Brand */}
          <a href="#" className="flex items-center gap-3">
            {brand.logoImage ? (
              <Image src={brand.logoImage} alt="Logo" width={40} height={40} className="rounded-full object-cover" />
            ) : (
              <div className="w-10 h-10 rounded-full bg-[#d97706] flex items-center justify-center text-white font-bold text-lg">
                {brand.logoText}
              </div>
            )}
            <div>
              <p className="text-white font-bold text-sm md:text-base leading-tight">{brand.companyName}</p>
              <p className="text-[#d97706] text-xs leading-tight tracking-wide">{brand.tagline}</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href}
                className="text-gray-200 hover:text-[#d97706] text-sm font-medium transition-colors duration-200">
                {l.label}
              </a>
            ))}
            <a href="#contact"
              className="bg-[#d97706] hover:bg-[#b45309] text-white text-sm font-semibold px-5 py-2 rounded-full transition-colors duration-200">
              Get Quote
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button className="md:hidden text-white p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-[#0f3d21] border-t border-green-800 pb-4">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                className="block text-gray-200 hover:text-[#d97706] px-4 py-3 text-sm font-medium">
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)}
              className="block mx-4 mt-2 text-center bg-[#d97706] text-white text-sm font-semibold px-5 py-2 rounded-full">
              Get Quote
            </a>
          </div>
        )}
      </div>
    </header>
  );
}

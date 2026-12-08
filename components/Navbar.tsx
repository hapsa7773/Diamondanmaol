
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Our Products", href: "/products" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-blue-100">

      <nav className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">

        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="relative w-[76px] h-[52px] sm:w-24 sm:h-16 flex-shrink-0"
        >
          <Image
            src="/images/logo.webp"
            alt="Diamond Anmol"
            fill
            priority
            sizes="(max-width: 640px) 76px, 96px"
            className="object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-700 hover:text-blue-700 transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Contact Button */}
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 bg-[#174B91] text-white px-3 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full text-xs sm:text-sm font-semibold hover:bg-[#A90F19] transition-all duration-300 whitespace-nowrap"
          >
            Get In Touch
            <ArrowUpRight size={15} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full text-[#174B91] hover:bg-blue-50 transition-colors"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden absolute top-full left-0 w-full bg-white border-t border-blue-100 shadow-lg"
        >
          <div className="px-5 py-4">

            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-3.5 border-b border-slate-100 text-slate-700 font-medium hover:text-[#174B91] transition-colors"
              >
                {link.name}
                <ArrowUpRight size={16} className="text-slate-400" />
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="mt-5 flex items-center justify-center gap-2 w-full bg-[#174B91] text-white py-3 rounded-full font-semibold hover:bg-[#A90F19] transition-colors"
            >
              Get In Touch
              <ArrowUpRight size={17} />
            </Link>

          </div>
        </div>
      )}

    </header>
  );
}

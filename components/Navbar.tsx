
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
      <nav className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">

        {/* Brand Logo */}
        <Link href="/" className="relative w-24 h-16 flex items-center">
          <Image
            src="/images/logo.webp"
            alt="Diamond Anmol"
            fill
            priority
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

        {/* CTA */}
        


<Link
  href="/contact"
  className="inline-flex items-center gap-2 bg-[#174B91] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#A90F19] transition-all duration-300"
>
  Get In Touch
  <ArrowUpRight size={17} />
</Link>


        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#174B91]"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-blue-100 px-6 py-5 space-y-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-slate-700 font-medium hover:text-blue-700"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center gap-2 text-blue-700 font-semibold"
          >
            Get In Touch <ArrowUpRight size={17} />
          </Link>
        </div>
      )}
    </header>
  );
}

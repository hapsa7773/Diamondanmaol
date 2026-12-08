
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Mail,
  Globe,
  ShieldCheck,
  Phone,
  MessageCircle,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#102F59] text-white pt-16 pb-7">

      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Main Footer */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          {/* Brand Column */}
          <div>
            <div className="relative w-32 h-24 bg-white rounded-xl p-2">
              <Image
                src="/images/logo.webp"
                alt="Diamond Anmol Logo"
                fill
                className="object-contain p-2"
              />
            </div>

            <p className="text-blue-100 text-sm leading-7 mt-5 max-w-xs">
              Diamond Anmol brings the goodness of dairy
              to your everyday life with Milk, Ghee and Dahi.
            </p>

            <p className="text-[#D9A52B] text-xs font-semibold tracking-widest mt-5">
              QUALITY | TRUST | HAPPINESS
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-sm text-blue-100">
              <Link href="/" className="hover:text-[#D9A52B] transition">
                Home
              </Link>

              <Link href="/about" className="hover:text-[#D9A52B] transition">
                About Us
              </Link>

              <Link href="/products" className="hover:text-[#D9A52B] transition">
                Our Products
              </Link>

              <Link href="/contact" className="hover:text-[#D9A52B] transition">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold text-lg mb-6">
              Our Products
            </h3>

            <div className="flex flex-col gap-4 text-sm text-blue-100">
              <Link href="/products" className="hover:text-[#D9A52B] transition">
                Fresh Milk
              </Link>

              <Link href="/products" className="hover:text-[#D9A52B] transition">
                Pure Ghee
              </Link>

              <Link href="/products" className="hover:text-[#D9A52B] transition">
                Fresh Dahi
              </Link>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 mt-7 bg-white text-[#174B91] px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#D9A52B] hover:text-white transition-all"
            >
              Get In Touch
              <ArrowUpRight size={17} />
            </Link>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-bold text-lg mb-6">
              Contact Information
            </h3>

            <div className="space-y-5 text-sm text-blue-100">

              {/* Address */}
              <div className="flex gap-3 items-start">
                <MapPin
                  size={20}
                  className="shrink-0 text-[#D9A52B] mt-1"
                />

                <p className="leading-6">
                  174 Kundriya Road Sub Health Centre Post,
                  Rajupur Bamiana, Bareilly (M Corp. + OG),
                  Bareilly Tahsil, Bareilly,
                  Uttar Pradesh - 243401.
                </p>
              </div>

              {/* Email */}
              <div className="flex gap-3 items-start">
                <Mail
                  size={20}
                  className="shrink-0 text-[#D9A52B] mt-1"
                />

                <a
                  href="mailto:diamondanmol76@gmail.com"
                  className="hover:text-[#D9A52B] transition break-all"
                >
                  diamondanmol76@gmail.com
                </a>
              </div>

              {/* Customer Care */}
              <div className="flex gap-3 items-start">
                <Phone
                  size={20}
                  className="shrink-0 text-[#D9A52B] mt-1"
                />

                <div>
                  <p className="text-white font-semibold mb-1">
                    Customer Care
                  </p>

                  <a
                    href="tel:+918006772221"
                    className="hover:text-[#D9A52B] transition"
                  >
                    +91 80067 72221
                  </a>

                  {/* Call and WhatsApp Buttons */}
                  <div className="flex flex-wrap gap-2 mt-3">

                    <a
                      href="tel:+918006772221"
                      className="inline-flex items-center gap-1.5 bg-white text-[#174B91] px-3 py-2 rounded-full text-xs font-semibold hover:bg-[#D9A52B] hover:text-white transition"
                    >
                      <Phone size={13} />
                      Call Now
                    </a>

                    <a
                      href="https://wa.me/918006772221"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 bg-[#25D366] text-white px-3 py-2 rounded-full text-xs font-semibold hover:bg-[#1DA851] transition"
                    >
                      <MessageCircle size={14} />
                      WhatsApp
                    </a>

                  </div>
                </div>
              </div>

              {/* Website */}
              <div className="flex gap-3 items-start">
                <Globe
                  size={20}
                  className="shrink-0 text-[#D9A52B] mt-1"
                />

                <a
                  href="https://www.diamondanmol.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D9A52B] transition"
                >
                  www.diamondanmol.com
                </a>
              </div>

              {/* FSSAI */}
              <div className="flex gap-3 items-start">
                <ShieldCheck
                  size={20}
                  className="shrink-0 text-[#D9A52B] mt-1"
                />

                <p className="leading-6">
                  FSSAI License No.
                  <span className="block font-semibold text-white">
                    22726185000044
                  </span>
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-blue-200">

          <p className="text-center md:text-left">
            © 2026 Diamond Anmol. All rights reserved.
          </p>

          <p className="tracking-wide">
            Quality | Trust | Happiness
          </p>

        </div>

      </div>
    </footer>
  );
}

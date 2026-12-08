
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const products = [
  {
    id: "01",
    name: "Fresh Milk",
    subtitle: "PASTEURISED MILK",
    description:
      "A familiar dairy essential for your everyday moments.",
    image: "/images/milk.webp",
    color: "#A90F19",
    bg: "#FFF2F2",
  },
  {
    id: "02",
    name: "Pure Ghee",
    subtitle: "RICH & TRADITIONAL",
    description:
      "A timeless addition to everyday cooking and special meals.",
    image: "/images/ghee.webp",
    color: "#C47A12",
    bg: "#FFF7E9",
  },
  {
    id: "03",
    name: "Fresh Dahi",
    subtitle: "DAILY DAIRY GOODNESS",
    description:
      "A classic dairy favourite for everyday dining.",
    image: "/images/dahi.webp",
    color: "#174B91",
    bg: "#F0F6FF",
  },
];

export default function ProductSection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-[0.25em] text-[#A90F19] uppercase">
            Our Products
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-[#173F75] mt-5 leading-tight">
            Goodness in
            <span className="text-[#A90F19]"> Every Form.</span>
          </h2>

          <p className="text-slate-500 mt-5 leading-7">
            Discover the dairy essentials from Diamond Anmol,
            made a part of your everyday moments.
          </p>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl transition-all duration-500"
            >
              {/* Product Image */}
              <div
                className="relative h-[340px] flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: product.bg }}
              >
                <span className="absolute top-6 left-6 text-sm font-bold text-slate-400">
                  {product.id}
                </span>

                <div className="relative w-[85%] h-[280px] transition-transform duration-500 group-hover:scale-105">
                  <Image
                    src={product.image}
                    alt={`Diamond Anmol ${product.name}`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 90vw, 33vw"
                  />
                </div>

                <span
                  className="absolute bottom-5 right-5 text-xs font-bold tracking-wider"
                  style={{ color: product.color }}
                >
                  DIAMOND ANMOL
                </span>
              </div>

              {/* Product Details */}
              <div className="p-7">
                <p
                  className="text-[10px] tracking-[0.2em] font-bold"
                  style={{ color: product.color }}
                >
                  {product.subtitle}
                </p>

                <div className="flex items-center justify-between mt-3">
                  <h3 className="text-2xl font-bold text-[#173F75]">
                    {product.name}
                  </h3>

                  <Link
                    href="/products"
                    aria-label={`Explore ${product.name}`}
                    className="w-11 h-11 rounded-full border border-slate-200 flex items-center justify-center text-[#174B91] group-hover:bg-[#174B91] group-hover:text-white transition-all"
                  >
                    <ArrowUpRight size={20} />
                  </Link>
                </div>

                <p className="text-sm text-slate-500 mt-3 leading-6">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <Link
            href="/products"
            className="inline-flex items-center gap-3 bg-[#174B91] text-white px-8 py-4 rounded-full hover:bg-[#A90F19] transition-all"
          >
            Explore All Products
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}

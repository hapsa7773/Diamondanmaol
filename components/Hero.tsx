
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

const products = [
  {
    name: "Milk",
    src: "/images/milk.webp",
  },
  {
    name: "Ghee",
    src: "/images/ghee.webp",
  },
  {
    name: "Dahi",
    src: "/images/dahi.webp",
  },
];

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F5F8FC]">

      {/* DESKTOP BACKGROUND */}
      <div className="absolute inset-0 -z-20 hidden md:block">
        <Image
          src="/images/diamond-hero-bg.png"
          alt="Diamond Anmol dairy products"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* DESKTOP OVERLAY */}
      <div className="absolute inset-0 -z-10 hidden md:block bg-gradient-to-r from-[#F5F8FC]/50 via-[#F5F8FC]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <div className="min-h-[650px] flex items-center py-12 md:py-16 lg:py-12">

          <div className="relative z-10 w-full max-w-xl">

            {/* BRAND TAG */}
            <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-blue-100 rounded-full px-4 py-2 mb-6 md:mb-7 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#A90F19]" />

              <span className="text-[10px] sm:text-xs font-semibold tracking-widest text-[#174B91] uppercase">
                Quality | Trust | Happiness
              </span>
            </div>

            {/* MOBILE HEADING + DAHI CUP */}
            <div className="grid grid-cols-[1fr_0.55fr] items-center gap-1 md:block">

              {/* MAIN HEADING */}
              <h1 className="text-[34px] min-[380px]:text-[38px] sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#173F75] leading-[1.12] tracking-tight">

                A Little More

                <span className="block text-[#A90F19] mt-1 md:mt-2">
                  Goodness
                </span>

                <span className="block">
                  Every Day.
                </span>

              </h1>

              {/* DAHI CUP - MOBILE ONLY */}
              <div className="relative md:hidden w-full h-[175px]">

                <Image
                  src="/images/dahi-cup.webp"
                  alt="Diamond Anmol Dahi Cup"
                  fill
                  sizes="40vw"
                  className="object-contain"
                />

              </div>

            </div>

            {/* MOBILE PRODUCTS - HORIZONTAL ROW */}
            <div className="md:hidden grid grid-cols-3 items-center gap-3 mt-6 mb-5">

              {products.map((product) => (
                <div
                  key={product.name}
                  className="flex flex-col items-center justify-center min-w-0"
                >

                  <div className="relative w-full h-[105px]">

                    <Image
                      src={product.src}
                      alt={`Diamond Anmol ${product.name}`}
                      fill
                      sizes="33vw"
                      className="object-contain"
                    />

                  </div>

                  <span className="text-xs font-semibold text-[#174B91] mt-1">
                    {product.name}
                  </span>

                </div>
              ))}

            </div>

            {/* DESCRIPTION */}
            <p className="mt-2 md:mt-7 text-sm sm:text-base md:text-lg leading-7 md:leading-8 text-slate-600 max-w-lg">

              Bringing the goodness of dairy to your everyday life.
              Discover Milk, Ghee and Dahi from Diamond Anmol.

            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap items-center gap-4 mt-7 md:mt-9">

              <Link
                href="/products"
                className="inline-flex items-center gap-2 md:gap-3 bg-[#174B91] text-white px-5 md:px-7 py-3 md:py-4 rounded-full text-sm md:text-base font-medium hover:bg-[#A90F19] transition-all shadow-lg"
              >
                Explore Products
                <ArrowRight size={17} />
              </Link>

              <Link
                href="/about"
                className="text-sm md:text-base text-[#174B91] font-semibold hover:text-[#A90F19] transition-colors"
              >
                Discover Our Story
              </Link>

            </div>

            {/* TRUST LINE */}
            <div className="flex items-center gap-3 mt-9 md:mt-12">

              <ShieldCheck
                className="text-[#D2A32C] shrink-0"
                size={23}
              />

              <p className="text-xs sm:text-sm text-slate-600">
                Diamond Anmol – Quality, Trust & Happiness
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

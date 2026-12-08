
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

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

      {/* HERO CONTENT */}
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

            {/* HEADING */}
            <h1 className="text-[42px] sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#173F75] leading-[1.08] tracking-tight">
              A Little More

              <span className="block text-[#A90F19] mt-1 md:mt-2">
                Goodness
              </span>

              <span className="block">
                Every Day.
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-5 md:mt-7 text-sm sm:text-base md:text-lg leading-7 md:leading-8 text-slate-600 max-w-lg">
              Bringing the goodness of dairy to your everyday life.
              Discover Milk, Ghee and Dahi from Diamond Anmol.
            </p>

            {/* BUTTONS */}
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

            {/* DESKTOP TRUST LINE */}
            <div className="hidden md:flex items-center gap-3 mt-12">
              <ShieldCheck className="text-[#D2A32C]" size={25} />

              <p className="text-sm text-slate-600">
                Diamond Anmol – Quality, Trust & Happiness
              </p>
            </div>

          </div>
        </div>

        {/* MOBILE PRODUCT IMAGE */}
        <div className="md:hidden w-full -mt-4 pb-5">

          <Image
            src="/images/diamond-hero-bg.png"
            alt="Diamond Anmol Milk, Ghee and Dahi"
            width={1536}
            height={1024}
            priority
            sizes="100vw"
            className="w-full h-auto object-contain"
          />

          {/* MOBILE TRUST LINE */}
          <div className="flex items-center justify-center gap-2 mt-3 pb-5">
            <ShieldCheck className="text-[#D2A32C]" size={21} />

            <p className="text-xs sm:text-sm text-slate-600">
              Diamond Anmol – Quality, Trust & Happiness
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

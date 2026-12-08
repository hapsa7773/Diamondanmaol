
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#F5F8FC]">

      {/* 3D Dairy Background */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/diamond-hero-bg.png"
          alt="Diamond Anmol Milk, Ghee and Dahi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Soft overlay for text readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#F5F8FC]/50 via-[#F5F8FC]/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="min-h-[650px] flex items-center py-16 lg:py-12">

          {/* Existing Hero Content */}
          <div className="relative z-10 max-w-xl">

            <div className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-blue-100 rounded-full px-4 py-2 mb-7 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#A90F19]" />
              <span className="text-xs font-semibold tracking-widest text-[#174B91] uppercase">
                Quality | Trust | Happiness
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#173F75] leading-[1.08] tracking-tight">
              A Little More
              <span className="block text-[#A90F19] mt-2">
                Goodness
              </span>
              <span className="block">Every Day.</span>
            </h1>

            <p className="mt-7 text-base md:text-lg leading-8 text-slate-600 max-w-lg">
              Bringing the goodness of dairy to your everyday life.
              Discover Milk, Ghee and Dahi from Diamond Anmol.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-9">

              <Link
                href="/products"
                className="inline-flex items-center gap-3 bg-[#174B91] text-white px-7 py-4 rounded-full font-medium hover:bg-[#A90F19] transition-all shadow-lg"
              >
                Explore Products
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/about"
                className="text-[#174B91] font-semibold hover:text-[#A90F19] transition-colors"
              >
                Discover Our Story
              </Link>

            </div>

            <div className="flex items-center gap-3 mt-12">
              <ShieldCheck className="text-[#D2A32C]" size={25} />
              <p className="text-sm text-slate-600">
                Diamond Anmol – Quality, Trust & Happiness
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

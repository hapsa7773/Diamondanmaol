
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Heart, ShieldCheck, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Quality",
    description: "A commitment to quality in everyday dairy essentials.",
  },
  {
    icon: Heart,
    title: "Trust",
    description: "Building trust through a brand families can recognise.",
  },
  {
    icon: Sparkles,
    title: "Happiness",
    description: "Bringing dairy goodness into everyday moments.",
  },
];

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-[#F5F8FC] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">

          {/* Left Visual */}
          <div className="relative flex flex-col items-center justify-center py-8 md:py-10">

            {/* Decorative Circles */}
            <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] md:w-[460px] md:h-[460px] rounded-full bg-[#E3ECF8]" />

            <div className="absolute w-[270px] h-[270px] sm:w-[350px] sm:h-[350px] md:w-[410px] md:h-[410px] rounded-full border border-[#D4AD54]/50" />

            {/* Brand Logo */}
            <div className="relative z-10 w-[90%] max-w-[420px]">
              <Image
                src="/images/logo.png"
                alt="Diamond Anmol Brand Logo"
                width={600}
                height={600}
                sizes="(max-width: 768px) 90vw, 420px"
                className="w-full h-auto object-contain drop-shadow-md"
              />
            </div>

            {/* Brand Promise Card */}
            <div className="relative z-20 mt-5 w-full max-w-[390px] rounded-2xl border border-[#D4AD54]/30 bg-white px-5 py-5 shadow-[0_12px_35px_rgba(23,63,117,0.10)]">

              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="h-px w-8 bg-[#D4AD54]" />
                <p className="text-[11px] font-bold tracking-[0.22em] text-slate-500 uppercase">
                  Our Brand Promise
                </p>
                <span className="h-px w-8 bg-[#D4AD54]" />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                <span className="text-base sm:text-lg font-bold text-[#174B91]">
                  Quality
                </span>
                <span className="text-[#D4AD54] font-bold">✦</span>
                <span className="text-base sm:text-lg font-bold text-[#174B91]">
                  Trust
                </span>
                <span className="text-[#D4AD54] font-bold">✦</span>
                <span className="text-base sm:text-lg font-bold text-[#174B91]">
                  Happiness
                </span>
              </div>

            </div>
          </div>

          {/* Right Content */}
          <div>
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-[#A90F19]">
              About Diamond Anmol
            </span>

            <h2 className="text-4xl md:text-5xl font-bold text-[#173F75] leading-tight mt-6">
              Bringing Goodness
              <span className="block text-[#A90F19]">
                Closer to Every Home.
              </span>
            </h2>

            <p className="text-slate-600 leading-8 mt-7">
              At Diamond Anmol, our brand stands for three simple
              values – Quality, Trust and Happiness.
              We bring together everyday dairy essentials like
              Milk, Ghee and Dahi under one trusted brand.
            </p>

            <p className="text-slate-600 leading-8 mt-4">
              From everyday meals to special family moments,
              Diamond Anmol is a part of the goodness people
              enjoy every day.
            </p>

            {/* Brand Values */}
            <div className="grid sm:grid-cols-3 gap-5 mt-10">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-[#174B91] shadow-sm">
                      <Icon size={21} />
                    </div>

                    <h3 className="font-bold text-[#173F75]">
                      {item.title}
                    </h3>

                    <p className="text-xs leading-5 text-slate-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-3 mt-10 bg-[#174B91] text-white px-7 py-4 rounded-full hover:bg-[#A90F19] transition-all duration-300"
            >
              Discover Our Story
              <ArrowUpRight size={18} />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}

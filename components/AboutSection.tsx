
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
    <section className="relative overflow-hidden bg-[#F5F8FC] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Visual */}
          <div className="relative min-h-[440px] md:min-h-[550px] flex items-center justify-center">

            <div className="absolute w-[330px] h-[330px] md:w-[460px] md:h-[460px] rounded-full bg-[#E3ECF8]" />

            <div className="absolute w-[290px] h-[290px] md:w-[410px] md:h-[410px] rounded-full border border-[#D4AD54]/50" />

            <div className="relative z-10 w-[85%] max-w-[420px]">
              <Image
                src="/images/logo.webp"
                alt="Diamond Anmol Brand Logo"
                width={600}
                height={600}
                className="w-full h-auto object-contain drop-shadow-sm"
              />
            </div>

            <div className="absolute bottom-5 left-2 md:left-8 bg-white rounded-2xl shadow-lg px-5 py-4">
              <p className="text-xs text-slate-500 tracking-wider">
                OUR BRAND PROMISE
              </p>
              <p className="text-lg font-bold text-[#174B91] mt-1">
                Quality | Trust | Happiness
              </p>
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

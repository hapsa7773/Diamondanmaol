
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Globe,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#F5F8FC] py-20 md:py-24 px-5">

      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-sm tracking-[0.25em] text-[#A90F19] font-bold">
          GET IN TOUCH
        </p>

        <h1 className="text-4xl md:text-6xl font-bold text-[#173F75] mt-5">
          Let's Connect.
        </h1>

        <p className="text-slate-600 mt-6 leading-8">
          Want to know more about Diamond Anmol and our dairy products?
          We would love to hear from you.
        </p>
      </div>

      {/* Contact Cards */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6 mt-16">

        {/* Customer Care */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-5">
            <Phone size={26} className="text-[#174B91]" />
          </div>

          <h2 className="text-xl font-bold text-[#173F75]">
            Customer Care
          </h2>

          <p className="text-slate-500 text-sm mt-3">
            Have questions about our products? Get in touch with our team.
          </p>

          <a
            href="tel:+918006772221"
            className="block text-xl font-bold text-[#173F75] mt-5 hover:text-[#A90F19] transition"
          >
            +91 80067 72221
          </a>

          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="tel:+918006772221"
              className="inline-flex items-center justify-center gap-2 bg-[#174B91] text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#A90F19] transition"
            >
              <Phone size={16} />
              Call Now
            </a>

            <a
              href="https://wa.me/918006772221"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-full text-sm font-semibold hover:bg-[#1DA851] transition"
            >
              <MessageCircle size={17} />
              WhatsApp Now
            </a>
          </div>
        </div>

        {/* Email */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-5">
            <Mail size={26} className="text-[#174B91]" />
          </div>

          <h2 className="text-xl font-bold text-[#173F75]">
            Email Us
          </h2>

          <p className="text-slate-500 text-sm mt-3">
            For business enquiries and product-related information, write to us.
          </p>

          <a
            href="mailto:diamondanmol76@gmail.com"
            className="inline-block text-base md:text-lg font-semibold text-[#173F75] mt-5 break-all hover:text-[#A90F19] transition"
          >
            diamondanmol76@gmail.com
          </a>
        </div>

        {/* Address */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-5">
            <MapPin size={26} className="text-[#174B91]" />
          </div>

          <h2 className="text-xl font-bold text-[#173F75]">
            Our Location
          </h2>

          <p className="text-slate-500 text-sm mt-3 leading-7">
            174 Kundriya Road Sub Health Centre Post,
            Rajupur Bamiana, Bareilly (M Corp. + OG),
            Bareilly Tahsil, Bareilly,
            Uttar Pradesh - 243401.
          </p>
        </div>

        {/* Website */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
          <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-5">
            <Globe size={26} className="text-[#174B91]" />
          </div>

          <h2 className="text-xl font-bold text-[#173F75]">
            Visit Our Website
          </h2>

          <p className="text-slate-500 text-sm mt-3">
            Explore Diamond Anmol and discover our range of dairy products.
          </p>

          <a
            href="https://www.diamondanmol.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-lg font-semibold text-[#173F75] mt-5 hover:text-[#A90F19] transition"
          >
            www.diamondanmol.com
          </a>
        </div>

      </div>

      {/* Bottom CTA */}
      <div className="max-w-5xl mx-auto mt-12 bg-[#173F75] rounded-2xl p-8 md:p-10 text-center text-white">
        <h2 className="text-2xl md:text-3xl font-bold">
          We're Just a Call Away!
        </h2>

        <p className="text-blue-100 mt-3 text-sm md:text-base">
          Connect with Diamond Anmol for any product enquiry.
        </p>

        <a
          href="tel:+918006772221"
          className="inline-flex items-center gap-2 mt-6 bg-white text-[#173F75] px-7 py-3 rounded-full font-bold hover:bg-[#D9A52B] hover:text-white transition"
        >
          <Phone size={18} />
          Contact Us
        </a>
      </div>

    </main>
  );
}

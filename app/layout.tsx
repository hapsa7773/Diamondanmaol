
import type { Metadata } from "next";
import WhatsAppButton from "../components/WhatsAppButton";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Preloader from "../components/Preloader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diamond Anmol | Quality, Trust & Happiness",
  description: "Discover Diamond Anmol Milk, Ghee and Dahi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <Footer />
          <WhatsAppButton />
          <Preloader/>
      </body>
    </html>
  );
}

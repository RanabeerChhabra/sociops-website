import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });

export const metadata: Metadata = {
  title: {
    default: "Sociops Media | Digital marketing that drives growth",
    template: "%s | Sociops Media",
  },
  description:
    "Sociops Media is a full-funnel digital marketing agency from New Delhi. Social media, performance ads, content and conversion-ready websites for ambitious brands in India and worldwide.",
  keywords:
    "digital marketing agency, social media marketing, lead generation, performance marketing, web development, New Delhi, India",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={sans.variable}>
      <body>
        {/* the purple-metal gradient that line icons are stroked with (icon-metal);
            in icon units, which run 0 to 24 */}
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <defs>
            <linearGradient id="metal-stroke" gradientUnits="userSpaceOnUse" x1="0" y1="2" x2="0" y2="22">
              <stop offset="0" stopColor="#9b76f6" />
              <stop offset="0.42" stopColor="#7841ea" />
              <stop offset="0.52" stopColor="#4c19ac" />
              <stop offset="0.68" stopColor="#6a2fd8" />
              <stop offset="1" stopColor="#8a60ef" />
            </linearGradient>
          </defs>
        </svg>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";

const sans = Inter_Tight({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-inter-tight" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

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
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

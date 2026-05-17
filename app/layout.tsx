import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sociops Media — Digital Excellence",
  description:
    "India's results-driven social media marketing agency. Lead generation, web development, content creation, and AI marketing for ambitious brands.",
  keywords: "social media marketing, lead generation, web development, digital marketing agency India",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body style={{ fontFamily: "var(--font-space-grotesk), 'Space Grotesk', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}

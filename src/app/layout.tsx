import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Montserrat, Tajawal } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const arabic = Tajawal({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOV — Made To Be Yours | Luxury Comfort & Loungewear",
  description: "Timeless pieces, made to be part of your everyday. Comfort for every you.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${arabic.variable}`}>
      <body className="bg-[#f6f3ee] text-[#1e1311] antialiased selection:bg-[#2b1810] selection:text-[#f6f3ee]">
        {children}
      </body>
    </html>
  );
}

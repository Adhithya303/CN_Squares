import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Renovyte — Architecture & Design Studio",
  description:
    "Boutique architecture studio crafting spaces that speak. Specializing in residential, commercial, and institutional design with an editorial, founder-led approach.",
  keywords: [
    "architecture",
    "design studio",
    "interior design",
    "renovation",
    "residential architecture",
    "commercial architecture",
  ],
  openGraph: {
    title: "Renovyte — Architecture & Design Studio",
    description:
      "Boutique architecture studio crafting spaces that speak.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

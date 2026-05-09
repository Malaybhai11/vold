import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vold Energy - Asia's No.1 Energy Drink | As Seen on Shark Tank",
  description: "Vold Energy Drink is a sugar-free, mixed fruit drink with natural caffeine, vitamins, and zero sugar. Powered by Shark Tank India. Order now!",
  keywords: "energy drink, vold, shark tank, sugar free, caffeine, vitamins, natural energy",
  openGraph: {
    title: "Vold Energy - Asia's No.1 Energy Drink",
    description: "Sugar-free energy drink with natural caffeine. As seen on Shark Tank India.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} min-h-screen bg-[#0a0a0a] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
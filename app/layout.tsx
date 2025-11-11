import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "BuyBot | Intelligent Checkout Agent",
  description:
    "BuyBot detects hesitation in checkout, delivers personalized offers, and powers one-click payments with AI optimization."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full bg-slate-950">
      <body className={`${inter.className} min-h-full text-slate-100`}>
        {children}
      </body>
    </html>
  );
}

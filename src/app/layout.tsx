import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Votegrity",
  description: "A 2024 prototype voting app, built to learn Solidity. Not for real elections.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="overflow-x-hidden scrollbar-hide">
      <body className={inter.className}><Providers>{children} <Toaster richColors /></Providers></body>
    </html>
  );
}

import "./globals.css";
import type { Metadata } from "next";
import { Red_Hat_Display } from "next/font/google";
import React from "react";

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Walf Image Forge",
  description:
    "Craft stylized wolf-inspired illustrations directly in your browser."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={redHatDisplay.variable}>
      <body>{children}</body>
    </html>
  );
}

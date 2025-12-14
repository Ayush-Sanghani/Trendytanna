import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Layout } from "@/components/layout";
import Providers from "@/components/providers/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "TrendyTanna - Your Trusted E-commerce Platform",
    template: "%s | TrendyTanna",
  },
  description:
    "Discover quality products at unbeatable prices. Shop fashion, electronics, home & garden, and more with free shipping on orders over $75.",
  keywords: [
    "ecommerce",
    "online shopping",
    "fashion",
    "electronics",
    "home & garden",
    "sports",
    "trendy products",
  ],
  authors: [{ name: "TrendyTanna" }],
  creator: "TrendyTanna",
  publisher: "TrendyTanna",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    title: "TrendyTanna - Your Trusted E-commerce Platform",
    description:
      "Discover quality products at unbeatable prices. Shop fashion, electronics, home & garden, and more.",
    siteName: "TrendyTanna",
  },
  twitter: {
    card: "summary_large_image",
    title: "TrendyTanna - Your Trusted E-commerce Platform",
    description:
      "Discover quality products at unbeatable prices. Shop fashion, electronics, home & garden, and more.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="light">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}
      >
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  );
}

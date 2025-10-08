import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { SITE_TITLE } from "@/lib/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: SITE_TITLE,
  description: "The Hidden Gem - Professional sports photography capturing the intensity and beauty of athletic moments.",
  keywords: ["sports photography", "athletic photography", "sports photographer", "the hidden gem", "professional photography"],
  authors: [{ name: "The Hidden Gem" }],
  openGraph: {
    title: SITE_TITLE,
    description: "The Hidden Gem - Professional sports photography capturing the intensity and beauty of athletic moments.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased bg-black text-white`}
      >
        <Toaster theme="dark" position="top-right" />
        {children}
      </body>
    </html>
  );
}

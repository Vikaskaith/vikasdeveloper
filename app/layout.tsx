
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./common.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PortfolioScripts from "../components/PortfolioScripts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vikas Kaith | Senior WordPress & E-commerce Developer",
  description:
    "Vikas Kaith is a Senior Web Developer with 7+ years of experience in WordPress, Shopify, Webflow, and Next.js. Building modern, responsive, and high-performance websites that drive business growth.",
  keywords: [
    "Senior WordPress Developer",
    "WordPress Developer",
    "Shopify Developer",
    "Webflow Developer",
    "Freelance WordPress Developer",
    "Next.js Developer",
  ],

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.svg",
  },
    verification: {
    google: "abrV2Kui3ulQYqCtdiiKe3NXObsuEx9LQLYJ7ElzqsA",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
        <PortfolioScripts />
      </body>
    </html>
  );
}

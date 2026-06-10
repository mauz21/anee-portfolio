import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://muhammad-anees-portfolio.vercel.app"),
  title: {
    default: `${profile.name} - ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description:
    profile.extendedBio,
  keywords: [
    "Muhammad Anees",
    "Full Stack Engineer",
    "AI Automation Engineer",
    "Next.js Developer",
    "SaaS Developer",
    "Workflow Automation",
  ],
  authors: [{ name: profile.name }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${profile.name} - ${profile.title}`,
    description: profile.extendedBio,
    type: "website",
    url: "https://muhammad-anees-portfolio.vercel.app",
    images: [
      {
        url: "/images/hero-reference.png",
        width: 1792,
        height: 1024,
        alt: `${profile.name} portfolio hero`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} - ${profile.title}`,
    description: profile.extendedBio,
    images: ["/images/hero-reference.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}

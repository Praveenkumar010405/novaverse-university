import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NovaVerse University | Where Innovation Meets Ambition",
  description:
    "NovaVerse University offers next-generation education with whole-brain learning, industry mentorship, innovation labs, and 95% placement support across 50+ programs.",
  keywords: [
    "university",
    "higher education",
    "engineering",
    "AI",
    "data science",
    "business",
    "admissions",
  ],
  authors: [{ name: "NovaVerse University" }],
  openGraph: {
    title: "NovaVerse University | Where Innovation Meets Ambition",
    description:
      "Shape your future with industry-integrated programs, global exposure, and a vibrant startup culture.",
    type: "website",
    locale: "en_US",
    siteName: "NovaVerse University",
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaVerse University",
    description:
      "Premium next-generation university for tomorrow's leaders.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}

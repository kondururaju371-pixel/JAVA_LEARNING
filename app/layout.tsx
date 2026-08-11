import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ToyBox — Modern Toy Store",
  description:
    "Discover the ultimate toy shopping experience with curated toys, playful design, and smart cart features.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "ToyBox — Modern Toy Store",
    description:
      "Discover the ultimate toy shopping experience with curated toys, playful design, and smart cart features.",
    type: "website",
    url: "https://example.com",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100`}
     className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

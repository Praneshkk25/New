import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vaishnavi Mahendran | Frontend Developer Portfolio",
  description:
    "Portfolio of Vaishnavi Mahendran, an aspiring frontend developer specializing in React, Next.js, and modern web technologies.",
  keywords: [
    "Frontend Developer",
    "React",
    "Next.js",
    "Web Development",
    "Portfolio",
  ],
  authors: [{ name: "Vaishnavi Mahendran" }],
  openGraph: {
    title: "Vaishnavi Mahendran | Frontend Developer Portfolio",
    description: "Portfolio showcasing projects and skills in web development",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className={inter.className}>
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-md"
        >
          Skip to main content
        </a>
        <Navigation />
        {children}
      </body>
    </html>
  );
}

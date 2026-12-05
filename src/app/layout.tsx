import { Inter, Chakra_Petch } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import SparkEffect from "@/components/SparkEffect";
import "./globals.css";
import CursorSpark from "@/components/cursorSpark";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Display font used by the Contact terminal (see --font-display in globals.css).
const chakraPetch = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Wazida-M-Esha",
  description:
    "Portfolio of Wazida Momtaz Esha, a Junior MERN Stack Developer passionate about building modern, responsive, and user-friendly web experiences with React, Next.js, TypeScript, Node.js, Express.js, and MongoDB.",
  keywords: [
    "Junior MERN Stack Developer",
    "MERN Stack",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Portfolio",
    "Wazida Momtaz Esha",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${chakraPetch.variable}`}>
      <body className="min-h-screen bg-navy-950 text-text-primary font-sans antialiased">
        <SparkEffect />
        <CursorSpark />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";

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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://rohitksingh.dev",
  ),
  alternates: process.env.NEXT_PUBLIC_SITE_URL
    ? { canonical: "/" }
    : undefined,
  title: "Rohit Kumar Singh — Software Engineer & AI Engineer",
  description:
    "Personal portfolio of Rohit Kumar Singh (rohitksingh-021): software engineering, full-stack systems, retrieval-augmented generation (RAG), and multi-agent AI products.",
  keywords: [
    "Rohit Kumar Singh",
    "rohitksingh-021",
    "Software Engineer",
    "AI Engineer",
    "Full-Stack Developer",
    "RAG",
    "Next.js",
    "FastAPI",
  ],
  authors: [{ name: "Rohit Kumar Singh", url: "https://github.com/rohitksingh-021" }],
  openGraph: {
    title: "Rohit Kumar Singh — Software Engineer & AI Engineer",
    description:
      "Building intelligent systems and thoughtful digital products across full-stack engineering, RAG architectures, and multi-agent AI.",
    type: "website",
    locale: "en_IN",
    siteName: "Rohit Kumar Singh",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohit Kumar Singh — Software Engineer & AI Engineer",
    description:
      "Building intelligent systems and thoughtful digital products across full-stack engineering, RAG architectures, and multi-agent AI.",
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
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen bg-[#F7F6F2] text-[#191919] antialiased">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}

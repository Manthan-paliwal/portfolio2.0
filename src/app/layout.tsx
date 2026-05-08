import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manthan Paliwal | Cybersecurity & AI Automation Engineer",
  description:
    "Portfolio of Manthan Paliwal — BCA final-year student passionate about cybersecurity, agentic AI systems, and intelligent automation.",
  keywords: [
    "Manthan Paliwal",
    "Cybersecurity",
    "AI Automation",
    "Agentic AI",
    "Ethical Hacking",
    "Portfolio",
  ],
  authors: [{ name: "Manthan Paliwal" }],
  openGraph: {
    title: "Manthan Paliwal | Cybersecurity & AI Automation Engineer",
    description:
      "Portfolio of Manthan Paliwal — Building secure, scalable, and innovative technology solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}

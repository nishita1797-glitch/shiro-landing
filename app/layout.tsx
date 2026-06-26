import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jetbrains-mono",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Shiro — Intelligent Data Automation Platform",
  description: "Shiro automates complex data workflows with AI-driven intelligence. Connect, scale, and optimize your operations in real time.",
  openGraph: {
    title: "Shiro — Intelligent Data Automation Platform",
    description: "Shiro automates complex data workflows with AI-driven intelligence. Connect, scale, and optimize your operations in real time.",
    type: "website",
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
      className={`${jetBrainsMono.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

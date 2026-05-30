import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CloudStateProvider } from "@/context/CloudStateContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CloudSphere AI - Premium Cloud Intelligence & Optimization",
  description: "Stunning AI-first dashboard designed for developers, startups, DevOps engineers, and cloud teams.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased text-white bg-[#0B0F19]`}
      >
        <CloudStateProvider>
          {children}
        </CloudStateProvider>
      </body>
    </html>
  );
}

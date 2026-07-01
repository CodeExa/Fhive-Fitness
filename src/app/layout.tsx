import type { Metadata } from "next";
import { Anton, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fhive Fitness | The Fitness Hive — Nagpur",
  description: "Fhive Fitness — The Fitness Hive. A premium strength and conditioning space in Trimurti Nagar, Nagpur. Built for people who show up, push hard, and get coached properly every time.",
  keywords: ["Fhive Fitness", "The Fitness Hive", "Nagpur", "Gym Nagpur", "Trimurti Nagar Gym", "Strength Training Nagpur", "Personal Coaching Nagpur"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${manrope.variable}`}>
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}

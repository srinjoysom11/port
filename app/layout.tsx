import type { Metadata } from "next";
import "./globals.css";

import { Orbitron, JetBrains_Mono } from "next/font/google";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Srinjo Portfolio",
  description: "Cyberpunk Mathematics Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${orbitron.variable}
          ${jetbrains.variable}
          bg-black text-white
        `}
      >
        {children}
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import "./globals.css";

import { Onest, Unbounded } from "next/font/google";

const onest = Onest({ subsets: ["latin", "latin-ext"], variable: "--font-onest" });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded" });

export const metadata: Metadata = {
  title: "Srinjoy Som | Software engineer and mathematician",
  description:
    "Srinjoy Som: software engineer and Mathematics & Computing graduate from IIT Guwahati. Projects, courses and research.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${onest.variable} ${unbounded.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

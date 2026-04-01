import type { Metadata } from "next";
import { Arvo } from "next/font/google";
import "./globals.css";

const arvo = Arvo({
  variable: "--font-arvo",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "E R I C S C H M I D T",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${arvo.variable}`}>
      <body className="min-h-screen w-screen">{children}</body>
    </html>
  );
}

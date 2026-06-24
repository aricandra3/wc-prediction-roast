import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Prediction Roast — World Cup 2026",
  description:
    "AI-powered World Cup prediction tracker with Walrus Memory. Get roasted for your wrong predictions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

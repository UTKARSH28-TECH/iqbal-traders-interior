import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Iqbal Traders & Interior | Premium Interior Design & False Ceiling Experts",
  description:
    "Modern interior design, false ceiling, designer lighting, wall panels, TV units and luxury interiors in Jamua, Giridih.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Iqbal Traders & Interior",
    description:
      "Premium interiors, false ceilings, designer lighting and luxury spaces in Jamua, Giridih.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={`${geist.variable} ${playfair.variable}`}>{children}</body>
    </html>
  );
}

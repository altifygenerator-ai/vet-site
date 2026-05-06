import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Wright’s Veterinary Hospital | Veterinarian in Glenwood, AR",
  description:
    "Wright’s Veterinary Hospital provides compassionate veterinary care in Glenwood, Arkansas, including in-house labs, surgery, dentistry, reproduction services, and same-day EIA testing.",
  keywords: [
    "Wright’s Veterinary Hospital",
    "veterinarian Glenwood AR",
    "vet clinic Glenwood Arkansas",
    "pet care Glenwood AR",
    "animal hospital Glenwood AR",
    "Coggins testing Glenwood AR",
  ],
  openGraph: {
    title: "Wright’s Veterinary Hospital | Glenwood, AR",
    description:
      "Compassionate local veterinary care for pets and animals in Glenwood, Arkansas.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable}`}>
        {children}
      </body>
    </html>
  );
}
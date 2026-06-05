import type { Metadata } from "next";
import {
  Playfair_Display,
  Poppins,
  Tajawal,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/constants";

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const ibmArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://ajmal-sudfah.vercel.app"
  ),
  title: `${SITE.nameAr} | ${SITE.nameEn} — Luxury Café & Lounge`,
  description: SITE.description,
  keywords: [
    "Ajmal Sudfah",
    "أجمل صدفة",
    "luxury café",
    "Saudi Arabia",
    "premium coffee",
    "lounge",
  ],
  openGraph: {
    title: `${SITE.nameAr} | ${SITE.nameEn}`,
    description: SITE.description,
    type: "website",
    locale: "ar_SA",
    images: ["/images/logo.png"],
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${playfair.variable} ${poppins.variable} ${tajawal.variable} ${ibmArabic.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-warm-cream text-coffee-dark antialiased">
        {children}
      </body>
    </html>
  );
}

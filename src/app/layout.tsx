import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import PinriseBanner from '@/components/PinriseBanner';

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ece Pilates & Yoga | 4.Levent, Beşiktaş - İstanbul",
  description:
    "4.Levent'te profesyonel pilates ve yoga dersleri. Deneyimli eğitmenler eşliğinde bedeninizi ve zihninizi dönüştürün. Ece Pilates & Yoga ile sağlıklı yaşamın kapılarını aralayın.",
  keywords: "pilates, yoga, 4.levent, beşiktaş, istanbul, ece pilates, sağlıklı yaşam",
  openGraph: {
    title: "Ece Pilates & Yoga | 4.Levent",
    description: "4.Levent'te profesyonel pilates ve yoga dersleri.",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${playfair.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}        <PinriseBanner />
              
{/* Pinrise Sales Banner */}
<script src="https://portal.pinrise.io/api/portal/banner.js?id=1cced8e8-cc47-4d3d-b57e-3d249844fa76" defer></script>
      </body>
    </html>
  );
}

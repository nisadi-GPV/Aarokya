import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aarokya Dental Care | Dental Implant & Orthodontic Center",
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  description:
    "Discover comfortable, comprehensive dental care at Aarokya Dental Care in Nelliyaddy — Dental Implants, Orthodontic Treatment, Root Canal Treatment, Teeth Bleaching, Laser Treatment, and complete family dental services.",
  keywords: [
    "Aarokya Dental Care",
    "Dental Implant & Orthodontic Center",
    "Dental Clinic Nelliyaddy",
    "Dental Implants",
    "Orthodontic Treatment",
    "Root Canal Treatment",
    "Teeth Bleaching",
    "Laser Dental Treatment",
    "Paediatric Dental Treatment",
  ],
  openGraph: {
    title: "Aarokya Dental Care | Dental Implant & Orthodontic Center",
    description:
      "Comfortable, comprehensive dental care designed to protect your oral health and bring out your confident smile.",
    type: "website",
    locale: "en_US",
    siteName: "Aarokya Dental Care",
  },
};

export const viewport: Viewport = {
  themeColor: "#8D0035",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-white text-[#111111] antialiased selection:bg-[#E60050]/15 selection:text-[#8D0035]">
        {children}
      </body>
    </html>
  );
}



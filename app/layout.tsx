import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { config } from "@/lib/config";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-jakarta" });

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: "Free 10-Day Marketing Plan & Consultation | Digital Nisal",
  description: config.description,
  openGraph: {
    title: "Free 10-Day Marketing Plan & Consultation | Digital Nisal",
    description: config.description,
    siteName: config.siteName,
    type: "website",
    locale: "en_US",
    images: [{ url: "/logo.png", width: 2172, height: 724, alt: "Digital Nisal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free 10-Day Marketing Plan & Consultation | Digital Nisal",
    description: config.description,
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${jakarta.variable} font-sans antialiased`}>{children}</body></html>;
}

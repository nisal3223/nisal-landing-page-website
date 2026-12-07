import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import MetaPixel from "@/components/MetaPixel";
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
  return (
    <html lang="en">
      <body className={`${jakarta.variable} font-sans antialiased`}>
        <MetaPixel />
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1152480930760506&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {children}
      </body>
    </html>
  );
}

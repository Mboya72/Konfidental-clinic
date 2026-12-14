
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import StructuredData from "./structured-data";

const gcNorthSans = localFont({
  src: [
    { path: "../public/fonts/GCNorthSansDemo-Thin.ttf", weight: "100" },
    { path: "../public/fonts/GCNorthSansDemo-ExtraLight.ttf", weight: "200" },
    { path: "../public/fonts/GCNorthSansDemo-Light.ttf", weight: "300" },
    { path: "../public/fonts/GCNorthSansDemo-Regular.ttf", weight: "400" },
    { path: "../public/fonts/GCNorthSansDemo-Medium.ttf", weight: "500" },
    { path: "../public/fonts/GCNorthSansDemo-SemiBold.ttf", weight: "600" },
    { path: "../public/fonts/GCNorthSansDemo-Bold.ttf", weight: "700" },
    { path: "../public/fonts/GCNorthSansDemo-ExtraBold.ttf", weight: "800" },
  ],
  variable: "--font-gc-north",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Konfidental Clinic | Dentist in Westlands, Nairobi",
    template: "%s | Konfidental Clinic",
  },
  description:
    "Looking for a dentist in Westlands, Nairobi? Konfidental Clinic offers personalized dental care, preventive dentistry and modern dental treatments. Book your appointment today.",
  applicationName: "Konfidental Clinic",
  keywords: [
    "Konfidental Clinic",
    "dentist in Westlands",
    "dental clinic in Westlands",
    "dentist in Nairobi",
    "dental clinic in Nairobi",
    "best dentist in Nairobi",
    "teeth whitening Nairobi",
    "dental implants Nairobi",
    "general dentistry Nairobi",
    "professional dental care Kenya",
    "Dr Heena Vaghela",
  ],
  authors: [{ name: "Konfidental Clinic" }],
  creator: "Konfidental Clinic",
  publisher: "Konfidental Clinic",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_KE",
    siteName: "Konfidental Clinic",
    title: "Konfidental Clinic | Comfortable Dental Care in Nairobi",
    description:
      "Your smile deserves comfortable, personalized dental care. Visit Konfidental Clinic in Westlands, Nairobi.",
    // Add your actual production-domain URL and OG image.
  },

  twitter: {
    card: "summary_large_image",
    title: "Konfidental Clinic | Dentist in Westlands, Nairobi",
    description:
      "Modern, personalized dental care in Westlands, Nairobi. Book your appointment with Konfidental Clinic.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-KE"
      className={`${gcNorthSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-(family-name:--font-gc-north)">
        <StructuredData />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

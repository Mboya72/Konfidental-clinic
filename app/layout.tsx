
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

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
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.konfidentalclinic.co.ke"),
  title: {
    default: "Konfidental Clinic | Comfortable Dental Care in Nairobi",
    template: "%s | Konfidental Clinic",
  },
  description:
    "Experience comfortable, modern dental care at Konfidental Clinic in Westlands, Nairobi. From routine checkups to advanced dental treatments, we're here for your smile.",
  openGraph: {
    title: "Konfidental Clinic | Comfortable Dental Care",
    description:
      "Modern dental care and personalized treatments in Westlands, Nairobi.",
    type: "website",
    locale: "en_KE",
    siteName: "Konfidental Clinic",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${gcNorthSans.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ("scrollRestoration" in history) {
                history.scrollRestoration = "manual";
              }

              if (window.location.hash) {
                history.replaceState(
                  null,
                  "",
                  window.location.pathname + window.location.search
                );
              }

              window.scrollTo(0, 0);
            `,
          }}
        />
      </head>

      <body className="flex min-h-full flex-col font-(family-name:--font-gc-north)">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

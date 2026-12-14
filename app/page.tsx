import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "Dentist in Westlands, Nairobi | Konfidental Clinic",
  description:
    "Visit Konfidental Clinic in Westlands, Nairobi for personalized dental care and modern dental treatments. Contact us to book your appointment.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dentist in Westlands, Nairobi | Konfidental Clinic",
    description:
      "Personalized dental care and modern dental treatments at Konfidental Clinic in Westlands, Nairobi.",
    type: "website",
  },
};

export default function Home() {
  return <HomeClient />;
}
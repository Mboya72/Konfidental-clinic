
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: "Konfidental Clinic",
    description:
      "Dental clinic providing personalized dental care in Westlands, Nairobi, Kenya.",
    email: "drheenavaghela@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Kenrail Towers, Northern Wing, Floor M1, Mkungu Close, off Ring Road",
      addressLocality: "Westlands",
      addressRegion: "Nairobi",
      addressCountry: "KE",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Nairobi",
      },
      {
        "@type": "Place",
        name: "Westlands",
      },
    ],
    sameAs: [
      "https://www.facebook.com/drheenavagheladentalclinic",
      "https://www.instagram.com/konfidentalclinic/",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

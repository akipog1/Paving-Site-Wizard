export default function SchemaMarkup() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "AB Paving Glasgow",
    url: "https://abpaving.online",
    logo: "https://abpaving.online/favicon.png",
    image: "https://abpaving.online/favicon.png",
    description:
      "Expert block paving driveways, gravel driveways, patios, and garden landscaping in Glasgow and surrounding areas. Family-run business with 10+ years experience.",
    telephone: "+447432421978",
    email: "abpavingglasgow@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Glasgow",
      postalCode: "G46",
      addressCountry: "GB",
      addressRegion: "Scotland",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "55.8017",
      longitude: "-4.2945",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "18:00",
      },
    ],
    areaServed: [
      "Glasgow",
      "Giffnock",
      "Newton Mearns",
      "Clarkston",
      "Thornliebank",
      "Barrhead",
      "East Renfrewshire",
      "Bearsden",
      "Milngavie",
      "Shawlands",
      "Pollokshields",
      "East Kilbride",
      "Rutherglen",
      "Bishopbriggs",
      "Cambuslang",
      "Motherwell",
      "Hamilton",
      "Newlands",
      "Battlefield",
      "Dennistoun",
      "Mount Florida",
      "Crookston",
      "Nitshill",
      "Cardonald",
      "Cathcart",
      "Kings Park",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Paving & Landscaping Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Block Paving Driveways Glasgow" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gravel Driveways Glasgow" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Patio Installation Glasgow" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Garden Landscaping Glasgow" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Garden Transformations Glasgow" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Driveway Repairs Glasgow" } },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "50",
      bestRating: "5",
    },
    review: [
      {
        "@type": "Review",
        author: { "@type": "Person", name: "Margaret T." },
        reviewRating: { "@type": "Rating", ratingValue: "5" },
        reviewBody:
          "AB Paving transformed our old, cracked driveway into something absolutely stunning. The herringbone block paving looks incredible.",
      },
      {
        "@type": "Review",
        author: { "@type": "Person", name: "David K." },
        reviewRating: { "@type": "Rating", ratingValue: "5" },
        reviewBody:
          "Brilliant work on our back garden patio. Used natural sandstone flags and the finish is perfect. Completed on time.",
      },
    ],
    sameAs: ["https://facebook.com/abpavingglasgow", "https://instagram.com/abpavingglasgow"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}

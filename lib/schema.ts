import { SITE, PRICING, FAQ } from "./constants";

// FAQPage — marks the 6-question FAQ as machine-readable Q&A for rich
// results + AI answer extraction. Answer text is also rendered in the DOM
// (see Faq.tsx) so crawlers see it both ways.
export function getFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE.url}/#faq`,
    mainEntity: FAQ.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

// ProfessionalService — web design agency, online/nationwide
export function getSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#org`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    email: SITE.email,
    slogan: SITE.tagline,
    description: SITE.description,
    founder: { "@type": "Person", name: SITE.founder },
    areaServed: { "@type": "Country", name: "United States" },
    knowsAbout: [
      "Web design",
      "Web development",
      "E-commerce",
      "Local SEO",
      "Landing pages",
      "Web applications",
    ],
    makesOffer: PRICING.tiers.map((t) => ({
      "@type": "Offer",
      name: `${t.tier} — ${t.name}`,
      priceSpecification: {
        "@type": "PriceSpecification",
        price: t.price.replace(/[$,]/g, ""),
        priceCurrency: "USD",
      },
    })),
  };
}

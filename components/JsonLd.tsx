export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Virtual Valley",
    url: "https://thevirtualvalley.com",
    logo: "https://thevirtualvalley.com/logo.png",
    image: "https://thevirtualvalley.com/opengraph-image",
    description:
      "Premium digital agency in Kolkata offering website development, social media management, and digital marketing across India.",
    email: "contact@thevirtualvalley.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "22.5726",
      longitude: "88.3639",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "22:00",
    },
    sameAs: [
      "https://www.instagram.com/thevirtualvalley/",
      "https://www.facebook.com/profile.php?id=61589295369603",
    ],
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Digital Agency Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Website Development" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Social Media Management" },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Website Repair & Maintenance",
          },
        },
      ],
    },
    priceRange: "INR INR",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function WebsiteJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Virtual Valley",
    url: "https://thevirtualvalley.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://thevirtualvalley.com/blog?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function FAQJsonLd() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What services does Virtual Valley offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Virtual Valley offers website development, website repair and maintenance, and social media management services across India.",
        },
      },
      {
        "@type": "Question",
        name: "How much does website development cost in India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Virtual Valley's websites start from ₹10,000 for a business or portfolio site, ₹18,000 for a corporate site and ₹25,000 for an e-commerce site. Website subscription plans start from ₹2,499 per month. Custom web applications are quoted individually.",
        },
      },
      {
        "@type": "Question",
        name: "Where is Virtual Valley located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Virtual Valley is based in Teghoria, Kolkata, West Bengal, India. We serve clients across all of India.",
        },
      },
      {
        "@type": "Question",
        name: "How can I contact Virtual Valley?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can reach Virtual Valley at contact@thevirtualvalley.com.",
        },
      },
      {
        "@type": "Question",
        name: "Does Virtual Valley work with clients across India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Virtual Valley serves clients across all of India, not just Kolkata.",
        },
      },
      {
        "@type": "Question",
        name: "What is the Virtual Valley Growth Partner Program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Growth Partner Program is a commission-based referral program where partners earn commission for every client they refer to Virtual Valley for website development or social media services.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to build a website?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Basic sites take 3–7 days, professional builds take 2–4 weeks, and enterprise solutions are scoped per project based on requirements.",
        },
      },
      {
        "@type": "Question",
        name: "What social media platforms does Virtual Valley manage?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Virtual Valley manages one platform per plan. Platforms include Instagram, Facebook, YouTube, and others based on client needs.",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
    />
  );
}

export function BlogPostingJsonLd({
  post,
}: {
  post: { slug: string; title: string; excerpt: string; date: string; updated: string };
}) {
  const url = `https://thevirtualvalley.com/blog/${post.slug}`;
  const organization = { "@type": "Organization", name: "Virtual Valley", url: "https://thevirtualvalley.com" };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated,
    image: "https://thevirtualvalley.com/opengraph-image",
    mainEntityOfPage: url,
    author: organization,
    publisher: { ...organization, logo: { "@type": "ImageObject", url: "https://thevirtualvalley.com/logo.png" } },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
    />
  );
}

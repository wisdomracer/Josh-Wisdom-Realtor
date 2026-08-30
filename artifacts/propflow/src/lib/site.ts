export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://joshwisdomrealtor.com";

export const siteName = "Josh Wisdom Realtor";

export const isPreviewDeployment =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_DEPLOYMENT_ENV === "preview" ||
  process.env.NEXT_PUBLIC_DEPLOYMENT_ENV === "staging";

export const agentName = "Josh Wisdom";

export const agentEmail = process.env.NEXT_PUBLIC_AGENT_EMAIL || "WisdomRacer@gmail.com";

export const agentPhone = "832-981-8920";

export const agentPhoneE164 = "+18329818920";

export const agentPhoneHref = `tel:${agentPhoneE164}`;

export const agentTextHref = `sms:${agentPhoneE164}`;

export const valuationFormHref = "/the-woodlands-home-value#valuation-form";

export const consultationFormHref = "/contact#consultation-form";

export function buildLeadEmailHref(subject: string, lines: Array<[string, string | undefined]>) {
  const body = lines
    .filter(([, value]) => value?.trim())
    .map(([label, value]) => `${label}: ${value?.trim().slice(0, 800)}`)
    .join("\n");

  return `mailto:${agentEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const calendarConfigured = Boolean(process.env.NEXT_PUBLIC_CALENDAR_URL);

export const calendarUrl = process.env.NEXT_PUBLIC_CALENDAR_URL || "/#contact";

export const brokerageName = "VIP Realty";

export const brokerageAddress = "5100 Westheimer Ste 200, Houston, TX 77027";

export const agentEntityId = absoluteUrl("/#agent");

export const authorEntityId = absoluteUrl("/about-josh#profile");

export const brokerageEntityId = absoluteUrl("/#brokerage");

export const brokeragePostalAddress = {
  "@type": "PostalAddress",
  streetAddress: "5100 Westheimer Ste 200",
  addressLocality: "Houston",
  addressRegion: "TX",
  postalCode: "77027",
  addressCountry: "US"
};

export const complianceConfig = {
  sponsoringBrokerName: brokerageName,
  brokerageAddress,
  licenseInfo: process.env.NEXT_PUBLIC_LICENSE_INFO || "",
  consumerProtectionNoticeUrl: "https://www.trec.texas.gov/forms/consumer-protection-notice",
  informationAboutBrokerageServicesUrl: "https://www.trec.texas.gov/forms/information-about-brokerage-services",
  googleBusinessProfileUrl: process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE_URL || "",
  harProfileUrl: process.env.NEXT_PUBLIC_HAR_PROFILE_URL || "",
  headshotUrl: process.env.NEXT_PUBLIC_HEADSHOT_URL || "",
  socialLinks: {
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || ""
  }
};

export const agentProfileUrls = [
  complianceConfig.googleBusinessProfileUrl,
  complianceConfig.harProfileUrl,
  ...Object.values(complianceConfig.socialLinks)
].filter(Boolean);

export const primaryMarkets = [
  "The Woodlands, Texas",
  "Carlton Woods, The Woodlands, Texas",
  "East Shore, The Woodlands, Texas",
  "Creekside Park, The Woodlands, Texas",
  "Sterling Ridge, The Woodlands, Texas",
  "Alden Bridge, The Woodlands, Texas",
  "Panther Creek, The Woodlands, Texas",
  "Cochran's Crossing, The Woodlands, Texas",
  "Grogan's Mill, The Woodlands, Texas",
  "Hughes Landing, The Woodlands, Texas",
  "College Park, The Woodlands, Texas",
  "The Woodlands Hills, Texas",
  "Tomball, Texas",
  "Spring, Texas",
  "Magnolia, Texas",
  "Conroe, Texas",
  "Montgomery, Texas",
  "Lake Conroe, Texas",
  "Greater Houston, Texas"
];

export const sellerServices = [
  "Listing agent representation",
  "Luxury home marketing",
  "Private home valuation",
  "Pre-list preparation planning",
  "Pricing strategy",
  "Offer and negotiation strategy",
  "The Woodlands community positioning"
];

export const buyerServices = [
  "Buyer representation",
  "Luxury home due diligence",
  "Property and community comparison",
  "Offer and negotiation strategy",
  "Relocation guidance",
  "Closing-cost and ownership planning"
];

export const realEstateServices = [...sellerServices, ...buyerServices];

export const localMarketProfiles = [
  {
    name: "The Woodlands",
    state: "Texas",
    intent: "Primary luxury and move-up seller market",
    sellerAngles: ["village positioning", "presentation quality", "pricing discipline", "relocation buyer clarity"]
  },
  {
    name: "Carlton Woods",
    state: "The Woodlands, Texas",
    intent: "Gated luxury and estate-home positioning",
    sellerAngles: ["privacy", "golf access", "architecture", "lot setting", "premium buyer expectations"]
  },
  {
    name: "East Shore",
    state: "The Woodlands, Texas",
    intent: "Waterway, Town Center, and lock-and-leave lifestyle positioning",
    sellerAngles: ["walkability", "Waterway proximity", "architecture", "low-maintenance luxury"]
  },
  {
    name: "Creekside Park",
    state: "The Woodlands, Texas",
    intent: "Newer-home, parks, trails, and Tomball-adjacent seller demand",
    sellerAngles: ["builder quality", "floor plan", "trail access", "school and commute context"]
  },
  {
    name: "Sterling Ridge",
    state: "The Woodlands, Texas",
    intent: "Move-up and golf-adjacent Woodlands seller positioning",
    sellerAngles: ["golf proximity", "village amenities", "floor plan", "condition", "commute context"]
  },
  {
    name: "Alden Bridge",
    state: "The Woodlands, Texas",
    intent: "Established village seller positioning with broad move-up demand",
    sellerAngles: ["parks", "school assignment context", "commute routes", "condition", "everyday convenience"]
  },
  {
    name: "Panther Creek",
    state: "The Woodlands, Texas",
    intent: "Established village positioning near Lake Woodlands and Town Center demand",
    sellerAngles: ["lake proximity", "trails", "Town Center access", "renovation quality", "lot setting"]
  },
  {
    name: "Cochran's Crossing",
    state: "The Woodlands, Texas",
    intent: "Central Woodlands village positioning for established homes and amenity access",
    sellerAngles: ["central location", "parks", "golf proximity", "updates", "buyer convenience"]
  },
  {
    name: "Grogan's Mill",
    state: "The Woodlands, Texas",
    intent: "Original Woodlands village positioning with mature trees and south-side access",
    sellerAngles: ["mature setting", "I-45 access", "renovation story", "lot setting", "Town Center proximity"]
  },
  {
    name: "Hughes Landing",
    state: "The Woodlands, Texas",
    intent: "Urban lakefront and lock-and-leave lifestyle positioning",
    sellerAngles: ["Lake Woodlands proximity", "walkability", "low-maintenance living", "amenities", "premium convenience"]
  },
  {
    name: "College Park",
    state: "The Woodlands, Texas",
    intent: "North Woodlands convenience, medical, retail, and commuter-route positioning",
    sellerAngles: ["I-45 access", "College Park Drive", "medical proximity", "condition", "daily convenience"]
  },
  {
    name: "The Woodlands Hills",
    state: "Willis and Conroe area, Texas",
    intent: "Newer master-planned resale positioning north of The Woodlands",
    sellerAngles: ["builder competition", "amenities", "upgrades", "lot setting", "newer-home buyer expectations"]
  },
  {
    name: "Tomball",
    state: "Texas",
    intent: "Northwest Houston sellers comparing space, value, and Woodlands-area access",
    sellerAngles: ["lot size", "Grand Parkway access", "acreage", "newer suburban communities"]
  },
  {
    name: "Spring",
    state: "Texas",
    intent: "North Houston sellers competing across established and newer neighborhoods",
    sellerAngles: ["condition", "school assignment context", "commute routes", "neighborhood amenities"]
  },
  {
    name: "Magnolia",
    state: "Texas",
    intent: "Acreage, privacy, new construction, and move-up seller positioning near The Woodlands",
    sellerAngles: ["land use", "privacy", "utilities", "Woodlands access", "lifestyle tradeoffs"]
  },
  {
    name: "Conroe",
    state: "Texas",
    intent: "Growth-market positioning for lake access, new construction, acreage, and Montgomery County buyers",
    sellerAngles: ["new construction competition", "Lake Conroe access", "commute context", "inventory", "buyer demand"]
  },
  {
    name: "Montgomery",
    state: "Texas",
    intent: "Lake Conroe-area luxury, golf, privacy, and acreage seller positioning",
    sellerAngles: ["lake access", "golf communities", "acreage", "privacy", "small-town lifestyle"]
  },
  {
    name: "Lake Conroe",
    state: "Texas",
    intent: "Waterfront and lifestyle luxury positioning for lake-area sellers",
    sellerAngles: ["waterfront quality", "boating access", "outdoor living", "views", "maintenance and restrictions"]
  }
];

export const siteTruthPolicy =
  "Content does not use stock or unverified location imagery. Photography, client proof, and property or market claims are published only with confirmed identity, location, permission, and supporting source material.";

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (normalizedPath === "/") {
    return siteUrl.replace(/\/$/, "");
  }

  const [pathWithoutHash, hash = ""] = normalizedPath.split("#");
  const [pathname, search = ""] = pathWithoutHash.split("?");
  const isFilePath = /\.[a-z0-9]+$/i.test(pathname);
  const canonicalPath =
    pathname !== "/" && !pathname.endsWith("/") && !isFilePath ? `${pathname}/` : pathname;
  const suffix = `${search ? `?${search}` : ""}${hash ? `#${hash}` : ""}`;

  return `${siteUrl.replace(/\/$/, "")}${canonicalPath}${suffix}`;
}

export function getBreadcrumbSchema(name: string, path: string) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) }
    ]
  };
}

export function getAgentAuthorSchema() {
  return {
    "@type": "Person",
    "@id": authorEntityId,
    name: agentName,
    url: absoluteUrl("/about-josh"),
    jobTitle: "Real Estate Agent",
    email: agentEmail,
    telephone: agentPhoneE164,
    worksFor: {
      "@type": "RealEstateAgent",
      "@id": brokerageEntityId,
      name: brokerageName
    },
    memberOf: { "@id": agentEntityId },
    areaServed: primaryMarkets.map((market) => ({ "@type": "Place", name: market })),
    knowsAbout: realEstateServices,
    mainEntityOfPage: absoluteUrl("/about-josh"),
    ...(agentProfileUrls.length ? { sameAs: agentProfileUrls } : {}),
    ...(complianceConfig.headshotUrl ? { image: complianceConfig.headshotUrl } : {}),
    ...(complianceConfig.licenseInfo
      ? {
          identifier: {
            "@type": "PropertyValue",
            propertyID: "Texas real estate license",
            value: complianceConfig.licenseInfo
          }
        }
      : {})
  };
}

export function getBrokerageSchema() {
  return {
    "@type": "RealEstateAgent",
    "@id": brokerageEntityId,
    name: brokerageName,
    address: brokeragePostalAddress
  };
}

export function getRealEstateAgentSchema() {
  return {
    "@type": "RealEstateAgent",
    "@id": agentEntityId,
    name: `${agentName} Realtor`,
    alternateName: siteName,
    description:
      "Luxury real estate representation, private home valuation, listing strategy, and property-specific buyer guidance for The Woodlands and North Houston.",
    url: absoluteUrl("/"),
    email: agentEmail,
    telephone: agentPhoneE164,
    address: brokeragePostalAddress,
    parentOrganization: { "@id": brokerageEntityId },
    member: { "@id": authorEntityId },
    areaServed: primaryMarkets.map((market) => ({ "@type": "Place", name: market })),
    knowsAbout: realEstateServices,
    makesOffer: realEstateServices.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service,
        areaServed: primaryMarkets.map((market) => ({ "@type": "Place", name: market }))
      }
    })),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: agentPhoneE164,
      email: agentEmail,
      contactType: "buyer and seller real estate consultation",
      areaServed: "The Woodlands, Texas",
      availableLanguage: "English"
    },
    publishingPrinciples: absoluteUrl("/trust/media-credits"),
    potentialAction: {
      "@type": "ContactAction",
      target: absoluteUrl("/contact")
    },
    ...(agentProfileUrls.length ? { sameAs: agentProfileUrls } : {}),
    ...(complianceConfig.headshotUrl ? { image: complianceConfig.headshotUrl } : {}),
    ...(complianceConfig.licenseInfo
      ? {
          identifier: {
            "@type": "PropertyValue",
            propertyID: "Texas real estate license",
            value: complianceConfig.licenseInfo
          }
        }
      : {})
  };
}

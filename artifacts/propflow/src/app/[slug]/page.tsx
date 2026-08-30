import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink, Home, MapPin } from "lucide-react";
import { notFound, permanentRedirect } from "next/navigation";
import { LeadForm } from "../../components/LeadForm";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { TrackedLink } from "../../components/TrackedLink";
import { blogPosts, getBlogPostsNewestFirst, getBlogReadingTime } from "../../lib/blog-posts";
import { getMarketReport, getReportMetrics } from "../../lib/market-reports";
import {
  getSeoLandingPage,
  getSeoRedirect,
  indexableSeoLandingPages,
  seoLandingPages,
  type SeoLandingPage
} from "../../lib/seo-pages";
import {
  absoluteUrl,
  agentEntityId,
  agentEmail,
  agentName,
  agentPhone,
  agentPhoneHref,
  brokerageAddress,
  brokerageName,
  calendarConfigured,
  calendarUrl,
  complianceConfig,
  getAgentAuthorSchema,
  sellerServices,
  siteName,
  valuationFormHref
} from "../../lib/site";

const woodlandsVillageLinks = [
  {
    name: "The Woodlands Villages",
    href: "/the-woodlands-villages",
    copy: "A hub for village-by-village seller positioning across The Woodlands."
  },
  {
    name: "Carlton Woods",
    href: "/carlton-woods-homes-for-sale",
    copy: "Gated estate, golf, privacy, and luxury buyer positioning."
  },
  {
    name: "East Shore",
    href: "/east-shore-homes-for-sale",
    copy: "Waterway, Market Street, walkability, and lock-and-leave lifestyle."
  },
  {
    name: "Creekside Park",
    href: "/creekside-park-homes-for-sale",
    copy: "Newer homes, trails, parks, Tomball access, and move-up demand."
  },
  {
    name: "Sterling Ridge",
    href: "/sterling-ridge-homes-for-sale",
    copy: "Golf context, village amenities, and west Woodlands move-up appeal."
  },
  {
    name: "Alden Bridge",
    href: "/alden-bridge-homes-for-sale",
    copy: "Established village convenience, parks, schools, and buyer confidence."
  },
  {
    name: "Panther Creek",
    href: "/panther-creek-homes-for-sale",
    copy: "Lake Woodlands, Town Center access, trails, and established character."
  },
  {
    name: "Cochran's Crossing",
    href: "/cochrans-crossing-homes-for-sale",
    copy: "Central Woodlands access, parks, golf proximity, and updated-home positioning."
  },
  {
    name: "Grogan's Mill",
    href: "/grogans-mill-homes-for-sale",
    copy: "Original Woodlands character, mature trees, south-side access, and renovation story."
  },
  {
    name: "Hughes Landing",
    href: "/hughes-landing-homes-for-sale",
    copy: "Lake Woodlands proximity, walkability, amenities, and premium convenience."
  },
  {
    name: "College Park",
    href: "/college-park-homes-for-sale",
    copy: "North Woodlands convenience, medical and retail access, and commuter-route context."
  },
  {
    name: "Indian Springs",
    href: "/indian-springs-listing-agent",
    copy: "Central Woodlands convenience, village amenities, lot setting, updates, and buyer confidence."
  },
  {
    name: "Grogan's Point",
    href: "/sell-my-house-grogans-point",
    copy: "Estate-home privacy, mature setting, south Woodlands access, and luxury seller positioning."
  },
  {
    name: "The Woodlands Hills",
    href: "/the-woodlands-hills-homes-for-sale",
    copy: "Newer master-planned amenities, builder competition, and resale positioning."
  }
];

const regionalMarketLinks = [
  {
    name: "The Woodlands Hills",
    href: "/the-woodlands-hills-homes-for-sale",
    sellerHref: "/greater-houston-listing-agent",
    copy: "Newer-home resale strategy, amenities, builder competition, and north Montgomery County access."
  },
  {
    name: "Tomball",
    href: "/tomball-homes-for-sale",
    sellerHref: "/tomball-listing-agent",
    copy: "Historic character, newer communities, acreage, Grand Parkway access, and Woodlands-area demand."
  },
  {
    name: "Spring",
    href: "/spring-tx-homes-for-sale",
    sellerHref: "/spring-tx-listing-agent",
    copy: "Established neighborhoods, newer communities, commute corridors, and broad North Houston demand."
  },
  {
    name: "Magnolia",
    href: "/magnolia-homes-for-sale",
    sellerHref: "/magnolia-listing-agent",
    copy: "Acreage, privacy, custom homes, newer communities, and space-oriented buyer priorities."
  },
  {
    name: "Conroe",
    href: "/conroe-homes-for-sale",
    sellerHref: "/greater-houston-listing-agent",
    copy: "New construction, lake access, acreage, downtown character, and Montgomery County growth."
  },
  {
    name: "Montgomery",
    href: "/montgomery-tx-homes-for-sale",
    sellerHref: "/greater-houston-listing-agent",
    copy: "Lake Conroe access, golf communities, acreage, privacy, and small-town lifestyle."
  },
  {
    name: "Lake Conroe",
    href: "/lake-conroe-luxury-homes",
    sellerHref: "/greater-houston-listing-agent",
    copy: "Waterfront quality, boating access, outdoor living, views, restrictions, and maintenance context."
  }
];

const listingPlanDeliverables = [
  {
    number: "01",
    title: "Property and pricing review",
    copy: "Confirm the property facts, improvements, likely buyer objections, relevant sold homes, and active alternatives before choosing a launch range."
  },
  {
    number: "02",
    title: "Preparation priorities",
    copy: "Separate the work that improves market position from projects that add cost, delay, or unnecessary disruption before the sale."
  },
  {
    number: "03",
    title: "Launch and showing plan",
    copy: "Coordinate media, property story, timing, showing access, privacy needs, feedback, and the first days of market exposure."
  },
  {
    number: "04",
    title: "Offer and risk comparison",
    copy: "Compare price with financing, appraisal exposure, option period, concessions, closing timing, leaseback needs, and likely net proceeds."
  }
];

const woodlandsOfficialResources: NonNullable<SeoLandingPage["officialResources"]> = [
  {
    title: "Village Associations & Address Lookup",
    href: "https://www.thewoodlandstownship-tx.gov/Community/Resident-Information/Village-Associations",
    description: "Confirm the Woodlands village connected to an address and review the applicable village association."
  },
  {
    title: "Covenants & Residential Standards",
    href: "https://www.thewoodlandstownship-tx.gov/Departments/Covenant-Administration/Covenants-Standards",
    description: "Review current Township standards and approval information relevant to property improvements and exterior changes."
  },
  {
    title: "School Districts Serving The Woodlands",
    href: "https://www.thewoodlandstownship-tx.gov/Community/Resident-Information/School-Districts",
    description: "Identify the districts serving the community, then verify the current campus assignment for the exact address."
  },
  {
    title: "Montgomery Central Appraisal District",
    href: "https://mcad-tx.org/property-search/",
    description: "Research Montgomery County property records when applicable. Tax appraisal values are not market-price recommendations."
  },
  {
    title: "Harris Central Appraisal District",
    href: "https://hcad.org/",
    description: "Research Harris County property records when applicable, including Creekside Park and other county-specific addresses."
  },
  {
    title: "FEMA Flood Map Service Center",
    href: "https://msc.fema.gov/portal/home",
    description: "Begin address-level flood-map research, then confirm current insurance, survey, drainage, and disclosure details separately."
  }
];

const montgomeryCountyOfficialResources: NonNullable<SeoLandingPage["officialResources"]> = [
  {
    title: "Montgomery Central Appraisal District",
    href: "https://mcad-tx.org/property-search/",
    description: "Research the applicable property record, legal description, characteristics, exemptions, and taxing units without treating assessed value as market value."
  },
  {
    title: "FEMA Flood Map Service Center",
    href: "https://msc.fema.gov/portal/home",
    description: "Start flood-map research by address, then confirm insurance, survey, drainage, and disclosure details with the appropriate professionals."
  }
];

const harrisCountyOfficialResources: NonNullable<SeoLandingPage["officialResources"]> = [
  {
    title: "Harris Central Appraisal District",
    href: "https://hcad.org/",
    description: "Research the applicable Harris County property record and characteristics without using the tax appraisal as a list-price or offer recommendation."
  },
  {
    title: "FEMA Flood Map Service Center",
    href: "https://msc.fema.gov/portal/home",
    description: "Start flood-map research by address, then confirm insurance, survey, drainage, and disclosure details with the appropriate professionals."
  }
];

const crossCountyOfficialResources: NonNullable<SeoLandingPage["officialResources"]> = [
  montgomeryCountyOfficialResources[0],
  harrisCountyOfficialResources[0],
  harrisCountyOfficialResources[1]
];

const woodlandsTownshipAreas = new Set([
  "The Woodlands",
  "Carlton Woods",
  "East Shore",
  "Creekside Park",
  "Sterling Ridge",
  "Alden Bridge",
  "Panther Creek",
  "Cochran's Crossing",
  "Grogan's Mill",
  "Grogan's Point",
  "Hughes Landing",
  "College Park",
  "Indian Springs",
  "Lake Woodlands",
  "The Woodlands Waterway"
]);

const buyerDueDiligenceChecks = [
  {
    title: "Confirm the property record",
    copy: "Match the address, county, legal description, reported characteristics, ownership context, and taxing units to the property under consideration."
  },
  {
    title: "Review restrictions and approvals",
    copy: "Identify applicable covenants, association documents, improvement approvals, use restrictions, fees, and rules before relying on marketing statements."
  },
  {
    title: "Verify location-dependent details",
    copy: "Confirm current school assignments, commute routes, nearby projects, amenities, utilities, and municipal or Township services for the exact address."
  },
  {
    title: "Investigate property-specific risk",
    copy: "Coordinate inspection, title, survey, flood-map, drainage, insurance, disclosure, and specialist review based on the property and contract."
  }
];

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const reportPublishedDate = "2026-07-05";
const reportModifiedDate = "2026-07-14";

export function generateStaticParams() {
  return [{ slug: "blog" }, ...seoLandingPages.map((page) => ({ slug: page.slug }))];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;

  if (slug === "blog") {
    return {
      title: "The Woodlands Real Estate Blog",
      description:
        "Seller guides, pricing strategy, luxury marketing, and community insights for The Woodlands, Tomball, and Greater Houston homeowners.",
      alternates: {
        canonical: absoluteUrl("/blog")
      }
    };
  }

  const redirectTarget = getSeoRedirect(slug);

  if (redirectTarget) {
    return {
      robots: {
        index: false,
        follow: true
      },
      alternates: {
        canonical: absoluteUrl(redirectTarget)
      }
    };
  }

  const page = getSeoLandingPage(slug);

  if (!page) {
    return {};
  }

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: absoluteUrl(`/${page.slug}`)
    },
    openGraph: {
      type: page.pageType === "report" ? "article" : "website",
      title: `${page.title} | Josh Wisdom Realtor`,
      description: page.description,
      url: absoluteUrl(`/${page.slug}`),
      siteName,
      ...(page.pageType === "report"
        ? {
            publishedTime: reportPublishedDate,
            modifiedTime: reportModifiedDate,
            authors: [absoluteUrl("/about-josh")]
          }
        : {}),
      images: [
        {
          url: absoluteUrl("/og.png"),
          width: 1200,
          height: 630,
          alt: `${page.title} by Josh Wisdom Realtor`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.title} | Josh Wisdom Realtor`,
      description: page.description
    }
  };
}

export default async function SeoLandingPage({ params }: PageProps) {
  const { slug } = await params;

  if (slug === "blog") {
    return <BlogIndexFallback />;
  }

  const redirectTarget = getSeoRedirect(slug);

  if (redirectTarget) {
    permanentRedirect(redirectTarget);
  }

  const page = getSeoLandingPage(slug);

  if (!page) {
    notFound();
  }

  const primaryArea = page.serviceArea[0];
  const isWoodlandsLocalPage = woodlandsTownshipAreas.has(primaryArea);
  const isBuyerPage = page.audience === "buyer";
  const isMixedPage = page.audience === "mixed";
  const isReportPage = page.pageType === "report";
  const marketReport = getMarketReport(page.slug);
  const isCommunityPage =
    page.pageType === "community" ||
    page.slug.includes("homes-for-sale") ||
    [
      "the-woodlands-luxury-homes",
      "the-woodlands-waterfront-homes",
      "the-woodlands-golf-course-homes",
      "the-woodlands-gated-communities"
    ].includes(page.slug);
  const isPrimaryListingPage = page.slug === "the-woodlands-listing-agent";
  const isPrimaryRealtorPage = page.slug === "the-woodlands-realtor";
  const isAboutPage = page.slug === "about-josh";
  const authorPosts = isAboutPage
    ? [...blogPosts]
        .sort((a, b) => (b.updated || b.published).localeCompare(a.updated || a.published))
        .slice(0, 3)
    : [];
  const isPrimaryWoodlandsTownshipArea = woodlandsTownshipAreas.has(primaryArea);
  const isCrossCountyArea = /Spring|Tomball/i.test(primaryArea);
  const isRegionalMarketPage =
    !isWoodlandsLocalPage &&
    (isCommunityPage ||
      ["tomball-listing-agent", "spring-tx-listing-agent", "magnolia-listing-agent", "greater-houston-listing-agent"].includes(
        page.slug
      ));
  const officialResources =
    page.officialResources?.length
      ? page.officialResources
      : isCommunityPage
        ? isPrimaryWoodlandsTownshipArea
          ? woodlandsOfficialResources
          : isCrossCountyArea
            ? crossCountyOfficialResources
            : montgomeryCountyOfficialResources
        : [];

  const villageLinks = woodlandsVillageLinks.filter((link) => link.href !== `/${page.slug}`);
  const nearbyRegionalMarkets = regionalMarketLinks.filter((link) => link.href !== `/${page.slug}`);
  const communityStrategyLinks = [
    {
      label: "Seller strategy",
      href: page.sellerPath || "/the-woodlands-listing-agent",
      copy: `Plan pricing, preparation, and launch strategy for ${page.serviceArea[0]}.`
    },
    {
      label: "Current market report",
      href: "/the-woodlands-market-report",
      copy: "Review the current market factors that matter before choosing a price or launch date."
    },
    {
      label: "Private home value",
      href: valuationFormHref,
      copy: "Request a local valuation based on address, condition, and timeline."
    }
  ];

  const preferredRelatedSlugs = isBuyerPage
    ? [
        "homes-for-sale-the-woodlands-tx",
        "the-woodlands-villages",
        "buying-a-home-the-woodlands",
        "the-woodlands-luxury-homes",
        "the-woodlands-relocation-guide",
        "about-josh"
      ]
    : isMixedPage
      ? [
          "the-woodlands-listing-agent",
          "the-woodlands-villages",
          "the-woodlands-relocation-guide",
          "homes-for-sale-the-woodlands-tx",
          "the-woodlands-market-report"
        ]
      : isReportPage
        ? [
            "the-woodlands-listing-agent",
            "the-woodlands-villages",
            "when-is-the-best-time-to-sell-in-the-woodlands",
            "the-woodlands-luxury-homes",
            "carlton-woods-homes-for-sale",
            "creekside-park-homes-for-sale"
          ]
        : [
            page.sellerPath?.replace(/^\//, ""),
            "the-woodlands-listing-agent",
            "the-woodlands-villages",
            "the-woodlands-market-report",
            "the-woodlands-luxury-homes",
            "about-josh"
          ];
  const contextualRelatedPages = indexableSeoLandingPages
    .filter((relatedPage) => relatedPage.slug !== page.slug)
    .filter((relatedPage) =>
      relatedPage.serviceArea.some((area) => page.serviceArea.includes(area)) ||
      relatedPage.keywords.some((keyword) =>
        page.keywords.some((pageKeyword) => pageKeyword.toLowerCase().includes(keyword.toLowerCase()) || keyword.toLowerCase().includes(pageKeyword.toLowerCase()))
      )
    );
  const relatedPages = [
    ...preferredRelatedSlugs
      .filter((slug): slug is string => Boolean(slug))
      .map((slug) => indexableSeoLandingPages.find((relatedPage) => relatedPage.slug === slug))
      .filter((relatedPage): relatedPage is (typeof indexableSeoLandingPages)[number] => Boolean(relatedPage)),
    ...contextualRelatedPages
  ]
    .filter((relatedPage) => relatedPage.slug !== page.slug)
    .filter((relatedPage, index, pages) => pages.findIndex((candidate) => candidate.slug === relatedPage.slug) === index)
    .slice(0, 6);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": isAboutPage ? "ProfilePage" : "WebPage",
      "@id": absoluteUrl(`/${page.slug}#webpage`),
      name: page.title,
      description: page.description,
      url: absoluteUrl(`/${page.slug}`),
      inLanguage: "en-US",
      ...(isAboutPage ? { dateModified: "2026-07-14" } : {}),
      ...(officialResources.length
        ? {
            citation: officialResources.map((resource) => ({
              "@type": "CreativeWork",
              name: resource.title,
              url: resource.href
            }))
          }
        : {}),
      ...(isAboutPage
        ? {
            mainEntity: {
              ...getAgentAuthorSchema(),
              description:
                "The Woodlands real estate agent focused on seller strategy, luxury home marketing, property-specific valuation, buyer representation, and relocation guidance.",
              email: agentEmail,
              telephone: agentPhone,
              areaServed: page.serviceArea.map((area) => ({
                "@type": "Place",
                name: area
              })),
              knowsAbout: [...page.keywords, ...sellerServices]
            },
            hasPart: authorPosts.map((post) => ({
              "@type": "BlogPosting",
              headline: post.title,
              url: absoluteUrl(`/blog/${post.slug}`),
              datePublished: post.published,
              dateModified: post.updated || post.published,
              author: {
                "@id": absoluteUrl("/about-josh#profile")
              }
            }))
          }
        : {
            about: { "@id": agentEntityId }
          })
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: isCommunityPage
        ? `${page.title} buyer and seller guidance`
        : isBuyerPage
        ? `${page.title} buyer guidance`
        : isMixedPage
          ? `${page.title} real estate representation`
          : isReportPage
            ? `${page.title} market and valuation guidance`
            : `${page.title} seller representation`,
      provider: {
        "@id": agentEntityId
      },
      serviceType: isCommunityPage
        ? "Residential buyer and seller representation with community guidance"
        : isBuyerPage
        ? "Residential buyer representation and relocation guidance"
        : isMixedPage
          ? "Residential real estate representation"
          : isReportPage
            ? "Residential market analysis and home valuation guidance"
            : "Residential real estate listing representation",
      areaServed: page.serviceArea.map((area) => ({
        "@type": "Place",
        name: area
      })),
      audience: {
        "@type": "Audience",
        audienceType: isCommunityPage
          ? "Home buyers, home sellers, and relocation clients"
          : isBuyerPage
          ? "Home buyers and relocation clients"
          : isMixedPage
            ? "Home sellers, buyers, and relocation clients"
            : "Home sellers"
      },
      termsOfService: isCommunityPage
        ? "Private buyer search or seller consultation request through the website"
        : isBuyerPage
        ? "Buyer consultation and relocation guidance request through the website"
        : isMixedPage
          ? "Private real estate consultation request through the website"
          : "Private consultation and valuation request through the website"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer
        }
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: absoluteUrl("/")
        },
        {
          "@type": "ListItem",
          position: 2,
          name: page.title,
          item: absoluteUrl(`/${page.slug}`)
        }
      ]
    },
    ...(isReportPage
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: page.title,
            description: page.description,
            image: {
              "@type": "ImageObject",
              url: absoluteUrl("/og.png"),
              width: 1200,
              height: 630
            },
            author: getAgentAuthorSchema(),
            publisher: {
              "@id": agentEntityId
            },
            datePublished: reportPublishedDate,
            dateModified: reportModifiedDate,
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": absoluteUrl(`/${page.slug}`)
            },
            inLanguage: "en-US",
            isAccessibleForFree: true,
            articleSection: page.sections.map((section) => section.heading),
            contentLocation: page.serviceArea.map((area) => ({
              "@type": "Place",
              name: area
            })),
            about: page.keywords.map((keyword) => ({
              "@type": "Thing",
              name: keyword
            }))
          }
        ]
      : []),
    ...(isWoodlandsLocalPage
      ? [
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "The Woodlands village guide pages",
            itemListElement: villageLinks.map((link, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: link.name,
              url: absoluteUrl(link.href)
            }))
          }
        ]
      : [])
  ];

  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_0.72fr] md:px-10 md:py-28">
        <div>
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">{page.eyebrow}</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-none tracking-tight md:text-8xl">{page.h1}</h1>
          <p className="mt-8 max-w-3xl text-xl leading-9 text-neutral-600">{page.intro}</p>
          {isReportPage || isPrimaryRealtorPage ? (
            <p className="mt-6 text-sm leading-7 text-neutral-500">
              By <Link href="/about-josh" className="font-semibold text-ink underline decoration-gold underline-offset-4">{agentName}</Link>
              {isReportPage ? " · Updated July 14, 2026 · Free seller resource" : " · Buyer and seller guidance for The Woodlands"}
            </p>
          ) : null}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <TrackedLink
              href={isMixedPage ? "/contact" : "#valuation"}
              eventName={isCommunityPage || isBuyerPage ? "click_buyer_search" : isMixedPage ? "click_consultation" : "click_home_value"}
              eventParams={{ page: page.slug, placement: "hero" }}
              className="inline-flex h-14 items-center justify-center bg-ink px-7 text-xs font-bold uppercase tracking-[0.24em] text-white"
            >
              {isCommunityPage
                ? "Request Current Homes"
                : isBuyerPage
                  ? "Plan My Search"
                  : isMixedPage
                    ? "Talk With Josh"
                  : isReportPage
                    ? "Request Current Report"
                    : "Get Home Value"}
            </TrackedLink>
            <TrackedLink
              href={
                isCommunityPage
                  ? valuationFormHref
                  : isBuyerPage
                    ? "/contact"
                    : isMixedPage
                      ? valuationFormHref
                  : calendarConfigured
                    ? calendarUrl
                    : isAboutPage
                      ? "/contact"
                      : "/about-josh"
              }
              eventName={isCommunityPage ? "click_seller_value" : isBuyerPage ? "click_buyer_search" : "click_listing_consultation"}
              eventParams={{ page: page.slug, placement: "hero_secondary", configured: calendarConfigured }}
              className="inline-flex h-14 items-center justify-center border border-ink px-7 text-xs font-bold uppercase tracking-[0.24em]"
            >
              {isCommunityPage
                ? "Value My Home"
                : isBuyerPage
                  ? "Ask Josh A Question"
                  : isMixedPage
                    ? "Request Home Value"
                  : calendarConfigured
                  ? "Schedule Consultation"
                  : isAboutPage
                    ? "Contact Josh"
                    : "Meet Josh"}
            </TrackedLink>
          </div>
        </div>

        <aside className="self-start border border-neutral-200 bg-bone p-6">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.28em] text-gold">Service Area</p>
          <div className="grid gap-3">
            {page.serviceArea.map((area) => (
              <div key={area} className="flex items-center gap-3 bg-white p-4 font-semibold">
                <MapPin className="text-gold" size={18} />
                {area}
              </div>
            ))}
          </div>
        </aside>
      </section>

      {isReportPage ? (
        <section className="bg-ink px-5 py-16 text-white md:px-10">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Report Standard</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">Useful market context without invented precision.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="border border-white/15 p-6">
                <h3 className="text-xl font-semibold">What this page explains</h3>
                <p className="mt-3 leading-7 text-white/70">
                  The metrics, comparisons, and property differences a seller should examine before choosing price, preparation, or timing.
                </p>
              </article>
              <article className="border border-white/15 p-6">
                <h3 className="text-xl font-semibold">What requires a current review</h3>
                <p className="mt-3 leading-7 text-white/70">
                  Exact MLS activity, relevant comparable sales, active competition, and the pricing implications for a specific address and condition.
                </p>
              </article>
            </div>
          </div>
        </section>
      ) : null}

      {marketReport ? (
        <section className="border-b border-neutral-200 bg-white px-5 py-16 md:px-10" aria-labelledby="report-data-heading">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-gold-dark">Verified Market Data</p>
                <h2 id="report-data-heading" className="mt-4 font-display text-4xl md:text-5xl">Current figures are awaiting an approved source.</h2>
              </div>
              <span className="self-start border border-amber-700 bg-amber-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-900">Awaiting verified data</span>
            </div>
            <p className="mt-6 max-w-3xl leading-7 text-neutral-600">No live statistics, date range or price segment are implied. Once approved data is available, this module will show the reporting period, segment, source and update date beside every result.</p>
            <dl className="mt-10 grid border-l border-t border-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
              {getReportMetrics(marketReport).map((metric) => (
                <div key={metric.label} className="border-b border-r border-neutral-200 p-5">
                  <dt className="text-sm font-semibold">{metric.label}</dt>
                  <dd className="mt-3 text-2xl font-display text-neutral-500">Not published</dd>
                  <dd className="mt-3 text-xs leading-5 text-neutral-500">{metric.definition}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 border border-neutral-200 bg-bone p-6">
              <h3 className="font-semibold">Methodology standard</h3>
              <p className="mt-3 leading-7 text-neutral-600">{marketReport.methodology}</p>
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-y border-neutral-200 bg-bone px-5 py-16 md:px-10">
        <div className="mx-auto grid max-w-6xl gap-5 md:grid-cols-2">
          {page.sections.map((section) => (
            <article key={section.heading} className="border border-neutral-200 bg-white p-8 shadow-luxury">
              <Home className="mb-8 text-gold" size={28} />
              <h2 className="mb-4 text-3xl font-semibold">{section.heading}</h2>
              <p className="leading-8 text-neutral-600">{section.body}</p>
            </article>
          ))}
        </div>
      </section>

      {isCommunityPage ? (
        <section className="bg-ink px-5 py-16 text-white md:px-10">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Current Availability</p>
              <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
                Build a current {page.serviceArea[0]} search around your priorities.
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
                Share your price range, timing, preferred home style, and must-haves. Josh can help verify current options and compare the property details that matter before you schedule tours or write an offer.
              </p>
            </div>
            <TrackedLink
              href="#valuation"
              eventName="click_buyer_search"
              eventParams={{ page: page.slug, placement: "availability_callout" }}
              className="inline-flex h-14 items-center justify-center bg-gold px-7 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:bg-white"
            >
              Request Current Homes
            </TrackedLink>
          </div>
        </section>
      ) : null}

      {isPrimaryListingPage ? (
        <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Before You List</p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Know what the plan includes.</h2>
              <p className="mt-6 text-lg leading-8 text-neutral-600">
                A listing conversation should produce decisions you can evaluate—not just a suggested price and a promise to market the home.
              </p>
              <Link
                href={valuationFormHref}
                className="mt-8 inline-flex h-14 items-center justify-center bg-ink px-7 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-gold hover:text-black"
              >
                Request a Private Review
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {listingPlanDeliverables.map((item) => (
                <article key={item.number} className="border border-neutral-200 p-7">
                  <p className="text-sm font-bold tracking-[0.2em] text-gold">{item.number}</p>
                  <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-4 leading-7 text-neutral-600">{item.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {isAboutPage ? (
        <section className="bg-ink px-5 py-20 text-white md:px-10 md:py-28">
          <div
            className={`mx-auto grid max-w-6xl gap-10 ${complianceConfig.headshotUrl ? "md:grid-cols-[0.78fr_1.22fr]" : ""}`}
          >
            {complianceConfig.headshotUrl ? (
              <img
                src={complianceConfig.headshotUrl}
                alt="Josh Wisdom, The Woodlands real estate agent"
                loading="lazy"
                className="h-full max-h-[680px] min-h-96 w-full object-cover"
              />
            ) : null}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Professional Profile</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">Local advice tied to the property and your decision.</h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
                Josh works with Woodlands-area sellers, buyers, and relocation clients who want a clear explanation of value, preparation, local alternatives, contract risk, and next steps before making a move.
              </p>
              <dl className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="border border-white/15 p-5">
                  <dt className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Sponsoring Broker</dt>
                  <dd className="mt-3 font-semibold">{brokerageName}</dd>
                  <dd className="mt-1 text-sm leading-6 text-white/60">{brokerageAddress}</dd>
                </div>
                <div className="border border-white/15 p-5">
                  <dt className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Primary Market</dt>
                  <dd className="mt-3 font-semibold">The Woodlands and North Houston</dd>
                  <dd className="mt-1 text-sm leading-6 text-white/60">Luxury, move-up, relocation, and seller representation</dd>
                </div>
                {complianceConfig.licenseInfo ? (
                  <div className="border border-white/15 p-5 sm:col-span-2">
                    <dt className="text-xs font-bold uppercase tracking-[0.2em] text-gold">License Information</dt>
                    <dd className="mt-3 font-semibold">{complianceConfig.licenseInfo}</dd>
                  </div>
                ) : null}
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <TrackedLink
                  href={agentPhoneHref}
                  eventName="click_call"
                  eventParams={{ placement: "about_profile" }}
                  className="inline-flex h-12 items-center justify-center bg-gold px-5 text-xs font-bold uppercase tracking-[0.18em] text-black"
                >
                  Call {agentPhone}
                </TrackedLink>
                <TrackedLink
                  href={`mailto:${agentEmail}`}
                  eventName="click_email"
                  eventParams={{ placement: "about_profile" }}
                  className="inline-flex h-12 items-center justify-center border border-white px-5 text-xs font-bold uppercase tracking-[0.18em]"
                >
                  Email Josh
                </TrackedLink>
                {complianceConfig.harProfileUrl ? (
                  <TrackedLink
                    href={complianceConfig.harProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_har_profile"
                    eventParams={{ placement: "about_profile" }}
                    className="inline-flex h-12 items-center justify-center border border-white px-5 text-xs font-bold uppercase tracking-[0.18em]"
                  >
                    HAR Profile
                  </TrackedLink>
                ) : null}
                {complianceConfig.googleBusinessProfileUrl ? (
                  <TrackedLink
                    href={complianceConfig.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    eventName="click_google_reviews"
                    eventParams={{ placement: "about_profile" }}
                    className="inline-flex h-12 items-center justify-center border border-white px-5 text-xs font-bold uppercase tracking-[0.18em]"
                  >
                    Google Business Profile
                  </TrackedLink>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {isAboutPage ? (
        <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28">
          <div className="grid gap-8 md:grid-cols-[0.72fr_1.28fr] md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">Published By Josh</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">Woodlands guidance you can evaluate before you call.</h2>
            </div>
            <div>
              <p className="max-w-3xl text-lg leading-8 text-neutral-600">
                Josh&apos;s articles explain pricing, preparation, valuation, luxury presentation, and offer risk in plain language. Read the strategy first, then use a private consultation to apply it to your property.
              </p>
              <Link href="/blog" className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em]">
                Explore all seller insights <ArrowRight size={18} className="text-gold" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {authorPosts.map((post) => (
              <article key={post.slug} className="flex h-full flex-col border border-neutral-200 p-7 transition hover:border-gold">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">{getBlogReadingTime(post)}</p>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{post.title}</h3>
                <p className="mt-4 flex-1 leading-7 text-neutral-600">{post.description}</p>
                <Link href={`/blog/${post.slug}`} className="mt-7 inline-flex items-center gap-2 font-semibold">
                  Read Josh&apos;s article <ArrowRight size={17} className="text-gold" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {officialResources.length ? (
        <section className="mx-auto max-w-6xl px-5 py-20 md:px-10">
          <div className="max-w-4xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Official Local Resources</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Verify the exact property, not just the ZIP code.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
              Use these government and community sources as a starting point for address-level research. Records,
              boundaries, standards, and assignments can change, so confirm current details before making a decision.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {officialResources.map((resource) => (
              <a
                key={resource.href}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-neutral-200 p-7 transition hover:border-gold"
              >
                <div className="flex items-start justify-between gap-5">
                  <h3 className="text-2xl font-semibold">{resource.title}</h3>
                  <ExternalLink className="shrink-0 text-gold" size={20} aria-hidden="true" />
                </div>
                <p className="mt-4 leading-7 text-neutral-600">{resource.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em]">
                  Open official source <ArrowRight size={17} className="text-gold transition group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
          <p className="mt-6 text-sm leading-6 text-neutral-500">
            Links reviewed July 2026. Public records and third-party maps are research inputs, not a substitute for
            title, survey, insurance, legal, tax, or school-district confirmation.
          </p>
          {isCommunityPage ? (
            <div className="mt-12 border border-neutral-200 bg-bone p-7 md:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Buyer Due Diligence</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight">
                Verify the exact {page.serviceArea[0]} property before you rely on the headline.
              </h3>
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {buyerDueDiligenceChecks.map((item, index) => (
                  <article key={item.title} className="bg-white p-6">
                    <p className="text-sm font-bold tracking-[0.18em] text-gold">{String(index + 1).padStart(2, "0")}</p>
                    <h4 className="mt-4 text-xl font-semibold">{item.title}</h4>
                    <p className="mt-3 leading-7 text-neutral-600">{item.copy}</p>
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {page.slug === "buying-a-home-the-woodlands" ? (
        <section className="border-y border-neutral-200 bg-bone px-5 py-20 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Buyer Research Library</p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
                Investigate the property before you inherit the risk.
              </h2>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-neutral-600">
                Use these Woodlands-specific guides to organize the questions that can change price, contract terms,
                insurance, carrying cost, and long-term ownership confidence.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  href: "/blog/buyer-closing-costs-the-woodlands-tx",
                  eyebrow: "Cash Planning",
                  title: "Buyer closing costs",
                  copy: "Separate loan, title, prepaid, escrow, credit, deposit, and cash-to-close figures."
                },
                {
                  href: "/blog/luxury-home-due-diligence-the-woodlands-tx",
                  eyebrow: "Property Review",
                  title: "Luxury home due diligence",
                  copy: "Coordinate inspections, records, covenants, title, survey, insurance, complex systems, and closing."
                },
                {
                  href: "/blog/flood-risk-flood-insurance-the-woodlands-tx",
                  eyebrow: "Risk & Insurance",
                  title: "Flood and drainage research",
                  copy: "Combine FEMA mapping with survey, site, disclosure, claim, inspection, and insurance evidence."
                },
                {
                  href: "/blog/property-taxes-the-woodlands-tx",
                  eyebrow: "Carrying Cost",
                  title: "Address-specific property taxes",
                  copy: "Verify appraisal records, exemptions, taxing units, and the buyer's likely post-closing position."
                }
              ].map((resource) => (
                <Link key={resource.href} href={resource.href} className="group bg-white p-7 transition hover:ring-1 hover:ring-gold">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">{resource.eyebrow}</p>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">{resource.title}</h3>
                  <p className="mt-4 leading-7 text-neutral-600">{resource.copy}</p>
                  <span className="mt-7 inline-flex items-center gap-2 font-semibold">
                    Read guide <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section id="valuation" className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.85fr_1fr] md:px-10">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">
            {isCommunityPage
              ? "Private Buyer Search"
              : isBuyerPage
                ? "Private Buyer Consultation"
                : isMixedPage
                  ? "Buyer & Seller Consultation"
                : isReportPage
                  ? "Current Property Review"
                  : "Private Seller Consultation"}
          </p>
          <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
            {isCommunityPage
              ? `Explore ${page.serviceArea[0]} with current local context.`
              : isBuyerPage
              ? "Start with local context before you tour."
              : isMixedPage
                ? "Buyer or seller, start with the right local questions."
              : isReportPage
                ? "Request current numbers before pricing."
              : "Start with a private plan for your property."}
          </h2>
          <div className="mt-10 grid gap-4">
            {(isCommunityPage
              ? ["Current availability verification", "Community and property comparison", "Offer and negotiation guidance"]
              : isBuyerPage
              ? ["Village and lifestyle comparison", "Current availability and property research", "Offer and due-diligence strategy"]
              : isMixedPage
                ? ["Village and property comparison", "Buyer or seller decision strategy", "Direct guidance from Josh Wisdom"]
              : isReportPage
                ? ["Current MLS verification", "Relevant comparable sales", "Property-specific pricing read"]
                : ["Private value review", "Preparation priorities", "Launch and negotiation plan"]
            ).map((item) => (
              <div key={item} className="flex items-center gap-3 border border-neutral-200 p-5 font-semibold">
                <Check className="text-gold" size={18} />
                {item}
              </div>
            ))}
          </div>
        </div>
        <LeadForm
          source={`seo-${page.slug}`}
          context={isBuyerPage || isCommunityPage ? "buyer" : isMixedPage ? "consultation" : "seller"}
        />
      </section>

      <section className="border-y border-neutral-200 bg-bone px-5 py-16 md:px-10">
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Questions</p>
          <div className="grid gap-4">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="border border-neutral-200 bg-white p-6">
                <summary className="cursor-pointer text-xl font-semibold">{faq.question}</summary>
                <p className="mt-4 leading-8 text-neutral-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {isCommunityPage ? (
        <section className="mx-auto max-w-6xl px-5 py-20 md:px-10">
          <div className="mb-10">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Community Next Steps</p>
            <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
              Connect the neighborhood research to a real plan.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {communityStrategyLinks.map((link) => (
              <Link key={link.href} href={link.href} className="group border border-neutral-200 p-6 transition hover:border-gold">
                <h3 className="text-2xl font-semibold">{link.label}</h3>
                <p className="mt-3 leading-7 text-neutral-600">{link.copy}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                  Continue <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {isWoodlandsLocalPage ? (
        <section className="mx-auto max-w-6xl px-5 py-20 md:px-10">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Woodlands Village Guide</p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Compare nearby seller markets.</h2>
            </div>
            <Link href="/the-woodlands-villages" className="inline-flex items-center gap-2 font-semibold">
              View village hub <ArrowRight size={18} className="text-gold" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {villageLinks.map((link) => (
              <Link key={link.href} href={link.href} className="group border border-neutral-200 p-5 transition hover:border-gold">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">The Woodlands</p>
                <h3 className="text-2xl font-semibold">{link.name}</h3>
                <p className="mt-3 leading-7 text-neutral-600">{link.copy}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold">
                  View guide <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {isRegionalMarketPage ? (
        <section className="border-y border-neutral-200 bg-bone px-5 py-20 md:px-10">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Nearby Market Guides</p>
                <h2 className="max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
                  Compare North Houston and lake-area markets.
                </h2>
              </div>
              <Link href="/the-woodlands-relocation-guide" className="inline-flex items-center gap-2 font-semibold">
                Relocation guide <ArrowRight size={18} className="text-gold" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {nearbyRegionalMarkets.map((link) => (
                <article key={link.href} className="border border-neutral-200 bg-white p-6">
                  <h3 className="text-2xl font-semibold">{link.name}</h3>
                  <p className="mt-3 leading-7 text-neutral-600">{link.copy}</p>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-bold uppercase tracking-[0.14em]">
                    <Link href={link.href} className="inline-flex items-center gap-2">
                      Explore market <ArrowRight size={16} className="text-gold" />
                    </Link>
                    {link.sellerHref !== `/${page.slug}` ? (
                      <Link href={link.sellerHref} className="inline-flex items-center gap-2">
                        Seller strategy <ArrowRight size={16} className="text-gold" />
                      </Link>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.78fr_1.22fr] md:px-10">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Market Focus</p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            {isCommunityPage ? "More local seller paths." : "More Woodlands seller paths."}
          </h2>
          <div className="mt-8 flex flex-wrap gap-2">
            {page.serviceArea.map((signal) => (
              <span key={signal} className="border border-neutral-200 px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-neutral-500">
                {signal}
              </span>
            ))}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {relatedPages.map((relatedPage) => (
            <Link
              key={relatedPage.slug}
              href={`/${relatedPage.slug}`}
              className="group border border-neutral-200 p-5 transition hover:border-gold"
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-gold">{relatedPage.eyebrow}</p>
              <h3 className="text-2xl font-semibold">{relatedPage.title}</h3>
              <p className="mt-3 leading-7 text-neutral-600">{relatedPage.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold">
                View page <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

function BlogIndexFallback() {
  return (
    <main className="min-h-screen bg-white text-ink">
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-10 md:py-28">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">Seller Insights</p>
        <h1 className="max-w-5xl text-5xl font-semibold leading-none tracking-tight md:text-8xl">
          The Woodlands Real Estate Blog
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-9 text-neutral-600">
          Practical guidance for homeowners preparing to sell in The Woodlands, Tomball, and the Greater Houston market.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {getBlogPostsNewestFirst().map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group border border-neutral-200 p-8 transition hover:border-gold">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-gold">{getBlogReadingTime(post)}</p>
              <h2 className="text-3xl font-semibold tracking-tight">{post.title}</h2>
              <p className="mt-4 leading-8 text-neutral-600">{post.description}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold">
                Read article <ArrowRight size={18} className="text-gold transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

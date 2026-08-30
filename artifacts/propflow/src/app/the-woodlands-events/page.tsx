import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, ExternalLink, MapPin, RefreshCcw } from "lucide-react";
import { LeadForm } from "../../components/LeadForm";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { getWoodlandsEvents } from "../../lib/events";
import { absoluteUrl, getAgentAuthorSchema, siteName, valuationFormHref } from "../../lib/site";

const officialEventCalendars = [
  {
    name: "Visit The Woodlands",
    href: "https://www.visitthewoodlands.com/events/"
  },
  {
    name: "The Woodlands Township",
    href: "https://www.thewoodlandstownship-tx.gov/Calendar.aspx"
  }
];

export const revalidate = 604800;

export const metadata: Metadata = {
  title: "The Woodlands Events",
  description:
    "Weekly events in The Woodlands, Texas, with source links and local lifestyle context for homeowners, buyers, sellers, and relocation clients.",
  alternates: {
    canonical: absoluteUrl("/the-woodlands-events")
  },
  openGraph: {
    title: "The Woodlands Events | Josh Wisdom Realtor",
    description:
      "A weekly refreshed local events page for The Woodlands, Texas, built from public local calendar sources.",
    url: absoluteUrl("/the-woodlands-events"),
    siteName,
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "The Woodlands Events | Josh Wisdom Realtor",
    description: "Weekly refreshed local events for The Woodlands, Texas."
  }
};

function formatFetchedAt(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "America/Chicago",
    timeZoneName: "short"
  }).format(new Date(value));
}

export default async function TheWoodlandsEventsPage() {
  const feed = await getWoodlandsEvents();
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "The Woodlands Events",
        description:
          "A weekly refreshed local events page for The Woodlands, Texas with source-linked events and local lifestyle context.",
        url: absoluteUrl("/the-woodlands-events"),
        author: getAgentAuthorSchema(),
        isPartOf: {
          "@type": "WebSite",
          name: siteName,
          url: absoluteUrl("/")
        },
        dateModified: feed.fetchedAt
      },
      ...feed.events.map((event) => ({
        "@type": "Event",
        name: event.title,
        url: event.href,
        startDate: event.startDate,
        ...(event.endDate ? { endDate: event.endDate } : {}),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: {
          "@type": "Place",
          name: event.venue
        },
        description: event.description || `${event.title} in The Woodlands area.`
      })),
      {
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
            name: "The Woodlands Events",
            item: absoluteUrl("/the-woodlands-events")
          }
        ]
      }
    ]
  };

  return (
    <main className="min-h-screen bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <SiteHeader />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[0.9fr_1.1fr] md:px-10 md:py-28">
        <div>
          <p className="mb-6 text-xs font-bold uppercase tracking-[0.4em] text-gold">Weekly Local Events</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-none tracking-tight md:text-8xl">
            The Woodlands Events
          </h1>
          <p className="mt-8 max-w-3xl text-xl leading-9 text-neutral-600">
            Current local events help buyers understand the rhythm of The Woodlands and help sellers explain lifestyle value
            without leaning on stale neighborhood copy.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href={valuationFormHref}
              className="inline-flex h-14 items-center justify-center gap-3 bg-ink px-7 text-xs font-bold uppercase tracking-[0.22em] text-white"
            >
              Get Home Value <ArrowRight size={18} />
            </Link>
            <a
              href={feed.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center gap-3 border border-ink px-7 text-xs font-bold uppercase tracking-[0.22em]"
            >
              Source Calendar <ExternalLink size={17} />
            </a>
          </div>
        </div>

        <aside className="self-start border border-neutral-200 bg-bone p-7 shadow-luxury">
          <RefreshCcw className="mb-8 text-gold" size={34} />
          <h2 className="text-3xl font-semibold">Checked against current sources.</h2>
          <p className="mt-5 leading-8 text-neutral-600">
            Event details are refreshed each week from the linked public calendar. Confirm the date, time, admission,
            and venue with the organizer before making plans.
          </p>
          <div className="mt-8 border-t border-neutral-200 pt-6 text-sm leading-7 text-neutral-600">
            <p>
              <strong className="text-ink">Last source check:</strong> {formatFetchedAt(feed.fetchedAt)}
            </p>
            <p>
              <strong className="text-ink">Current feed source:</strong> Woodlands Online
            </p>
            <div className="mt-5 grid gap-2 border-t border-neutral-200 pt-5">
              <strong className="text-ink">Official calendars for cross-checking:</strong>
              {officialEventCalendars.map((calendar) => (
                <a
                  key={calendar.href}
                  href={calendar.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-semibold text-ink underline decoration-gold underline-offset-4"
                >
                  {calendar.name} <ExternalLink size={14} />
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section className="border-y border-neutral-200 bg-bone px-5 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Source-Linked Listings</p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Upcoming local events.</h2>
            </div>
            <p className="max-w-xl leading-7 text-neutral-600">
              Always confirm event details with the linked organizer before going. Dates, venues, and ticket details can change.
            </p>
          </div>

          {feed.events.length ? (
            <div className="grid gap-px overflow-hidden border border-neutral-200 bg-neutral-200">
              {feed.events.map((event) => (
                <article key={`${event.title}-${event.dateLabel}-${event.venue}`} className="grid gap-5 bg-white p-6 lg:grid-cols-[0.7fr_1.1fr_1.1fr_auto] lg:items-center">
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                    <CalendarDays size={18} />
                    {event.dateLabel}
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold">{event.title}</h3>
                    {event.description ? <p className="mt-2 line-clamp-2 leading-7 text-neutral-600">{event.description}</p> : null}
                  </div>
                  <div className="grid gap-2 leading-7 text-neutral-600">
                    <span className="inline-flex items-start gap-2">
                      <MapPin className="mt-1 shrink-0 text-gold" size={17} />
                      {event.venue}
                    </span>
                    <span className="inline-flex items-center gap-2 text-sm">
                      <Clock className="text-gold" size={16} />
                      Source: {event.source}
                    </span>
                  </div>
                  <a
                    href={event.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 border border-ink px-5 text-xs font-bold uppercase tracking-[0.18em] transition hover:border-gold hover:text-gold"
                  >
                    Details <ExternalLink size={16} />
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-neutral-200 bg-white p-8">
              <h3 className="text-3xl font-semibold">The event feed could not be refreshed.</h3>
              <p className="mt-4 leading-8 text-neutral-600">
                The public source may have changed its page structure or blocked the request. Use the source calendar link
                above for current events until the parser is adjusted.
              </p>
              {feed.error ? <p className="mt-4 text-sm font-semibold text-neutral-500">Fetch note: {feed.error}</p> : null}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-10">
        <div>
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Lifestyle Context</p>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Events are part of local real estate value.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "For Sellers",
              copy: "Local events support lifestyle positioning when a listing is near Market Street, Hughes Landing, Town Center, Waterway, parks, or The Pavilion."
            },
            {
              title: "For Buyers",
              copy: "A current event calendar helps relocation buyers understand weekends, traffic patterns, walkability, and the feel of different Woodlands locations."
            },
            {
              title: "For Search",
              copy: "Weekly source refreshes keep the page useful for people and search systems without pretending a stale hand-built list is current."
            }
          ].map((item) => (
            <article key={item.title} className="border border-neutral-200 p-7">
              <h3 className="text-2xl font-semibold">{item.title}</h3>
              <p className="mt-4 leading-8 text-neutral-600">{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-bone px-5 py-20 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.85fr_1fr]">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-gold">Local Real Estate Next Step</p>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">Planning a move in or around The Woodlands?</h2>
            <p className="mt-6 text-lg leading-8 text-neutral-600">
              Whether you are selling, buying, or relocating, share your timing and priorities to start a private conversation
              about neighborhoods, value, competition, and the next decision in front of you.
            </p>
          </div>
          <LeadForm source="events-page" context="consultation" />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

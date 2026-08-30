import type { Metadata } from "next";
import { Analytics } from "../components/Analytics";
import { AttributionCapture } from "../components/AttributionCapture";
import { StickyConversionBar } from "../components/StickyConversionBar";
import { absoluteUrl, agentName, isPreviewDeployment, siteName, siteUrl } from "../lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: "The Woodlands Realtor | Josh Wisdom",
    template: "%s | Josh Wisdom Realtor"
  },
  description:
    "Luxury Realtor guidance in The Woodlands for strategic home sales, private valuations, premium marketing, buyer representation, and relocation.",
  authors: [{ name: agentName, url: absoluteUrl("/") }],
  creator: agentName,
  publisher: agentName,
  openGraph: {
    type: "website",
    url: absoluteUrl("/"),
    siteName,
    title: "The Woodlands Realtor | Josh Wisdom",
    description:
      "Strategic home sales, private valuations, luxury marketing, and property-specific buyer representation in The Woodlands, Texas.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Josh Wisdom Realtor serving The Woodlands and North Houston"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "The Woodlands Realtor | Josh Wisdom",
    description:
      "Luxury seller and buyer representation for The Woodlands, Spring, Tomball, and North Houston clients.",
    images: [absoluteUrl("/og.png")]
  },
  category: "real estate",
  alternates: {
    canonical: absoluteUrl("/"),
    types: {
      "application/ld+json": absoluteUrl("/entity.json"),
      "application/rss+xml": absoluteUrl("/feed.xml"),
      "text/plain": absoluteUrl("/llms.txt")
    }
  },
  robots: {
    index: !isPreviewDeployment,
    follow: !isPreviewDeployment,
    googleBot: {
      index: !isPreviewDeployment,
      follow: !isPreviewDeployment,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  other: {
    "geo.region": "US-TX",
    "geo.placename": "The Woodlands",
    "geo.position": "30.1658;-95.4613",
    ICBM: "30.1658, -95.4613"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <AttributionCapture />
        <Analytics />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <StickyConversionBar />
      </body>
    </html>
  );
}

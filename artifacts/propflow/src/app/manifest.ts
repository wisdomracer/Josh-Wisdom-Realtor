import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "The Woodlands Listing Agent",
    short_name: "Woodlands Agent",
    description: "Luxury seller representation and home valuation guidance with Josh Wisdom Realtor.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#050505",
    categories: ["real estate", "business"],
    lang: "en-US"
  };
}

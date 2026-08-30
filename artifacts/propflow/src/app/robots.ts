import type { MetadataRoute } from "next";
import { absoluteUrl, isPreviewDeployment } from "../lib/site";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/llms.txt", "/entity.json"],
      disallow: ["/api/"]
    },
    sitemap: absoluteUrl("/sitemap.xml")
  };
}

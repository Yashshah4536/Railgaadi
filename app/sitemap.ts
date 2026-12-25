import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Only pages with words of their own. A train's page is live data, so it is found through search, not listed here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/` }, { url: `${SITE_URL}/about` }];
}

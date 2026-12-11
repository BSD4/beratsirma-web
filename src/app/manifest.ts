import type { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/data/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO_CONFIG.defaultTitle,
    short_name: SEO_CONFIG.siteName,
    description: SEO_CONFIG.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0A0C0F",
    theme_color: "#0A0C0F",
    lang: "tr",
  };
}

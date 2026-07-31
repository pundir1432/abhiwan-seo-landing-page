import { MetadataRoute } from "next";
import seoPagesData from "@/data/seoPages.json";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.abhiwan.com";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
  ];

  const dynamicRoutes: MetadataRoute.Sitemap = Object.keys(seoPagesData).map((slug) => ({
    url: `${baseUrl}/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}

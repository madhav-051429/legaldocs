import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://legaldocs.in";

  // List of all generated routes
  const routes = [
    "",
    "/about",
    "/privacy-policy",
    "/disclaimer",
    "/rent-agreement",
    "/nda",
    "/resignation-letter",
    "/affidavit",
    "/freelance-contract",
    "/employment-contract",
    "/legal-notice",
    "/power-of-attorney",
    "/partnership-deed",
    "/experience-letter",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}

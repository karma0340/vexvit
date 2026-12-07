import type { MetadataRoute } from "next";
import { PRODUCT_SUITES } from "@/data/products";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://vexvit.com";

const STATIC_ROUTES = [
  "",
  "/products",
  "/services",
  "/work",
  "/partner",
  "/about",
  "/careers",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route || "/"}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const suiteEntries: MetadataRoute.Sitemap = PRODUCT_SUITES.map((suite) => ({
    url: `${SITE_URL}/products/${suite.slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [...staticEntries, ...suiteEntries];
}

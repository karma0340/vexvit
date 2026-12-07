import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vexvit — White-Label App Ecosystems & Custom Engineering",
    short_name: "Vexvit",
    description:
      "Deploy branded Food, Taxi, Quick Commerce, Pharmacy, Services, Hotels & Super Apps or partner with our in-house Web, Mobile, AI & Cloud team.",
    start_url: "/",
    display: "standalone",
    background_color: "#050816",
    theme_color: "#050816",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/favicon.ico",
        sizes: "32x32 16x16",
        type: "image/x-icon",
      },
    ],
  };
}

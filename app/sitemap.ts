import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://dar.wang/" },
    { url: "https://dar.wang/about" },
    { url: "https://dar.wang/projects" },
    { url: "https://dar.wang/takarakuji" },
  ];
}

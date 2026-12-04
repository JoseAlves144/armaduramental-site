import type { MetadataRoute } from "next";
import { site } from "@/lib/site/config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Armadura",
    description: site.description,
    lang: "pt-BR",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0E17",
    theme_color: "#0B0E17",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}

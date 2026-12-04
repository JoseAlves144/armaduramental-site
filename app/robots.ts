import type { MetadataRoute } from "next";
import { buildRobots } from "@/lib/seo/robots";
import { site } from "@/lib/site/config";

export default function robots(): MetadataRoute.Robots {
  return buildRobots(site);
}

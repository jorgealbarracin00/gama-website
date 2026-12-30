import type { MetadataRoute } from "next";
import { listSpecimens, specimenPath } from "@/lib/specimens/registry";
import { home } from "@/registry";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/apps",
    "/software",
    "/software/teams",
    "/games",
    "/games/aussie-rocket-bloke",
    "/games/aussie-rocket-bloke/support",
    "/games/aussie-rocket-bloke/privacy",
    "/games/aussie-rocket-bloke/terms",
    "/games/parachute",
    "/games/parachute/support",
    "/games/parachute/privacy",
    "/support",
    "/security",
    "/incubation",
    "/ideas",
    "/archive",
    "/archive/cashcast-native",
    "/incubation/wayline/manager",
    ...listSpecimens().map(specimenPath),
  ];
  return [...new Set(paths)].map((path) => ({
    url: home + path,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}

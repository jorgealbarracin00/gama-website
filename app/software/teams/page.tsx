import { Teams, meta } from "@/components/market/Market";
export const metadata = meta(
  "/software/teams",
  "Free workforce management and production planning | GAMA Teams",
  "Plan production, check inventory and track jobs with GAMA Teams. Free for existing businesses and invited staff. New business registration is closed.",
);
export default function Page() {
  return <Teams />;
}

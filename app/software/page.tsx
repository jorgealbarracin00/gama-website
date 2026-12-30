import { Catalogue, meta } from "@/components/market/Market";
export const metadata = meta(
  "/software",
  "GAMA Software Division | Personal & business software",
  "Explore free apps, QR BANG! web memberships, CashCast forecasts and free production planning for existing GAMA Teams businesses.",
);
export default function Page() {
  return <Catalogue software />;
}

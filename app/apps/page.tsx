import { Catalogue, meta } from "@/components/market/Market";
export const metadata = meta(
  "/apps",
  "Products for iPhone, iPad, Mac and web | GAMA Dynamics",
  "Compare apps and games for iPhone, iPad, Apple Watch, Mac and the web. Check Australian prices, try Project Party or create a QR code.",
);
export default function Page() {
  return <Catalogue />;
}

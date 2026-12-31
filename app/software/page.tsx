import { Catalogue, meta } from "@/components/market/Market";
export const metadata = meta(
  "/software",
  "GAMA Software Division | Personal & business software",
  "Create photo reports in FixDocket, design QR codes, forecast your cash flow or try a language lesson. Explore apps for iPhone, iPad, Mac and web.",
);
export default function Page() {
  return <Catalogue software />;
}

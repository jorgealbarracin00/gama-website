import { Games, meta } from "@/components/market/Market";
export const metadata = meta(
  "/games",
  "GAMA Games Division | Games & simulations",
  "Play Project Party on a TV with phones as controllers or download DunnyMaster. Check Web, PWA and Apple availability for Parachute: Earn Your Wings and preview Aussie Rocket Bloke.",
);
export default function Page() {
  return <Games />;
}

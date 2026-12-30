import { Games, meta } from "@/components/market/Market";
export const metadata = meta(
  "/games",
  "GAMA Games Division | Games & simulations",
  "Play Project Party on a TV with phones as controllers or download DunnyMaster. Preview Parachute: Earn Your Wings and Aussie Rocket Bloke for iPhone and iPad.",
);
export default function Page() {
  return <Games />;
}

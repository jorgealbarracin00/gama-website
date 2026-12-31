import { Games, meta } from "@/components/market/Market";
export const metadata = meta(
  "/games",
  "GAMA Games Division | Games & simulations",
  "Play TinkerTurns, Parachute and Project Party in your browser. Find Aussie Rocket Bloke, Parachute and DunnyMaster for iPhone and iPad, with Australian prices.",
);
export default function Page() {
  return <Games />;
}

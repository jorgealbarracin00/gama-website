import entries from "./products.json";
export type Product = (typeof entries)[number];
export const products = entries.filter((p) => p.approved === true);
// Apple remains the source record. A released browser channel gets its own
// storefront projection without changing the native store URL or status.
export const webChannel = entries.find(p=>p.id==="wings")!.channels.find(c=>"web" in c && c.web)!
type WebOffer={sku:string,amount:number,currency:string,price:string,sales:boolean,demo:boolean,base:string,classification:{mark:string,advice:string},terms:string}
export const webGame = (webChannel as typeof webChannel & {web: WebOffer}).web
export const liveDevices = (p: Product) =>
  p.channels.filter(c => c.status === "Available Now").flatMap(c => c.devices);
export const available = products.filter(
  (p) => p.availability === "Available Now",
);
export const upcoming = products.filter(
  (p) => p.availability === "Coming Soon",
);
export const features = available
  .filter((p) => p.featured > 0)
  .sort((a, b) => a.featured - b.featured);
export function item(id: string) {
  const p = products.find((p) => p.id === id);
  if (!p) throw new Error("Unapproved product reference");
  return p;
}
export const planner = item("cash").site + "tools/fortnightly-balance-planner";
export const home = "https://gamadynamics.com.au";
export const contact = "mailto:support@gamadynamics.com.au";
export const histories: Record<string, string> = {
  tara: "tara",
  memoir: "memoirechoes",
  grocerymaster: "grocerymaster",
  timescope: "gamatimescope",
  cashcast: "cash",
};

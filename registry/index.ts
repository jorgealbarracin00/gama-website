import entries from "./products.json";
export type Product = (typeof entries)[number];
export const products = entries.filter((p) => p.approved === true);
// Apple remains the source record. A released browser channel gets its own
// storefront projection without changing the native store URL or status.
export const webChannel = entries.find(p=>p.id==="wings")!.channels.find(c=>"web" in c && c.web)!
type WebOffer={sku:string,amount:number,currency:string,price:string,sales:boolean,demo:boolean,base:string,classification:{mark:string,advice:string},terms:string}
export const webGame = (webChannel as typeof webChannel & {web: WebOffer}).web
function storefront(p:Product):Product {
  if(p.id!=="wings" || webChannel.status!=="Available Now")return p
  return {...p,availability:webChannel.status,technical:webChannel.technical,platforms:p.channels.flatMap(c=>c.devices),
    requirements:"Web & PWA",price:webGame.price+" once on the web",conditions:"Web access follows your GAMA account. Apple purchases are separate.",
    action:"Web game & purchases",access:p.site}
}
const displayed = products.map(storefront)
export const available = displayed.filter(
  (p) => p.availability === "Available Now",
);
export const upcoming = displayed.filter(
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

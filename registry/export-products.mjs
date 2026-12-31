// Private work stays outside this repository. Only projected, approved records may enter site builds.
import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  existsSync,
  copyFileSync,
} from "node:fs";
import { resolve, join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const sites = {
  cash: "cash",
  grocerymaster: "grocery",
  gamatimescope: "time",
  memoirechoes: "memoir",
  simplyprojects: "simply",
  dunnymaster: "dunny",
  tara: "tara",
  qr: "qr",
};
const records = JSON.parse(
  readFileSync(join(repo, "registry/products.json"), "utf8"),
);
const seen = new Set();
const fields =
  "id name division category problem audience summary difference icon images platforms requirements technical availability approved price model region currency minorUnits conditions trialDays site store access action signIn support privacy terms featured color version evidence checked video channels".split(
    " ",
  );
for (const p of records) {
  assert.equal(p.approved, true);
  const qr = p.id === "qr";
  const extra = qr ? ["memberships"] : p.id==="teams" ? ["join","register","enquiry"] : p.poster ? ["poster"] : [];
  assert.deepEqual(Object.keys(p).sort(), [...fields,...extra].sort(),p.id);
  assert.deepEqual(p.channels[0], {devices:p.platforms,status:p.availability,technical:p.technical,url:p.access,version:p.version});
  if(p.id==="wings"){
    const channels=p.channels.filter(c=>c.web)
    assert.equal(channels.length,1)
    const [channel]=channels,w=channel.web
    assert.deepEqual(channel.devices,["Web","PWA"])
    assert.equal(w.base,new URL(p.site).pathname+"/play")
    assert(Number.isSafeInteger(w.amount) && w.amount>0 && /^[A-Z]{3}$/.test(w.currency))
    assert.equal(w.price,new Intl.NumberFormat("en-AU",{style:"currency",currency:w.currency,currencyDisplay:"code"}).format(w.amount/100))
    assert.equal(channel.url,w.sales||w.demo?p.site+"/play":"")
    assert.equal(channel.status,w.sales||w.demo?"Available Now":"Coming Soon")
    assert(!w.terms || new URL(w.terms).origin===new URL(p.site).origin)
  }
  const devices = new Set();
  for(const c of p.channels) {
    assert(c.devices.length && c.status && c.technical);
    for (const device of c.devices) { assert(!devices.has(device)); devices.add(device); }
    if (["Coming Soon","Private Pilot","In Development"].includes(c.status)) assert(!c.url);
    if (c.status === "Available Now") assert(c.url && ["Operational","Published"].includes(c.technical));
    if (c.technical === "Published") assert(c.status==="Available Now" && c.url.startsWith("https://apps.apple.com/au/app/"));
    if (/review|submitted|approved/i.test(c.technical)) assert(!c.url && c.status==="Coming Soon");
  }
  if(p.video) assert(/^https:\/\/www\.linkedin\.com\/(posts|feed\/update)\/[a-zA-Z0-9:_-]+\/$/.test(p.video));
  for (const c of p.channels.filter(c=>c.url)) {
    assert(c.url===p.access || c.url===p.store || c.web && c.url===p.site+"/play");
  }
  if(p.id==="teams") assert(p.price==="Free" && p.availability==="Business Solutions" && p.join && p.enquiry);
  if(p.id==="party") assert(p.site==="https://party.gamadynamics.com.au/" && p.site===p.access);
  if (qr) {
    assert.equal(p.currency, "AUD");
    assert.deepEqual(p.platforms, ["Web"]);
    assert(p.store && p.access === "https://qrbang.gamadynamics.com.au/");
    const tiers = p.memberships;
    assert.deepEqual(tiers.map(x => x.name), ["Free","Mini","Personal","Plus","Business"]);
    assert.deepEqual(tiers.map(x => x.monthly), [0, ...p.minorUnits]);
    assert.equal(tiers[0].dynamic, 0);
    const keys = ["monthly","visits","mb","transfer","hosted","dynamic","api"];
    for (const t of tiers) {
      assert.deepEqual(Object.keys(t).sort(), ["name",...keys].sort());
      assert(keys.every(k => Number.isSafeInteger(t[k]) && t[k] >= 0));
    }
  }
  assert(!seen.has(p.id) && /^[a-z]+$/.test(p.id));
  seen.add(p.id);
  assert(
    !/party-pilot|gama-qa|localhost|michael\.|\.vercel\.app|secret|password/i.test(
      JSON.stringify(p),
    ),
  );
  assert(["Software", "Games"].includes(p.division));
  for (const src of [p.icon,p.poster?.src, ...p.images.map((x) => x.src)].filter(Boolean)) {
    assert(
      /^\/(collection|games\/(aussie-rocket-bloke|parachute))\/[a-zA-Z0-9.-]+$/.test(src) &&
        existsSync(repo + "/public" + src),
      src,
    );
  }
  for (const f of [
    "join","register","enquiry","support",
    "access",
    "site",
    "terms",
    "signIn",
    "privacy",
    "store",
  ])
    if (p[f]) {
      const u = new URL(p[f]);
      assert(
        u.protocol === "mailto:"
          ? u.pathname === "support@gamadynamics.com.au"
          : u.protocol === "https:" &&
              !u.password &&
              !u.username &&
              (/(^|\.)gamadynamics\.com\.au$/.test(u.hostname) ||
                ["www.apple.com", "apps.apple.com"].includes(u.hostname)),
        p.id + " " + f,
      );
    }
  if (p.availability !== "Available Now") {
    assert(!p.store && !p.featured && !p.minorUnits.length);
    continue;
  }
  assert(
    p.icon &&
      p.price &&
      p.access &&
      p.images.length &&
      p.platforms.length &&
      p.site &&
      p.conditions &&
      p.support &&
      p.privacy,
  );
  if (p.store)
    assert(
      p.channels.some(c => c.technical === "Published" && c.url === p.store) &&
        p.store.startsWith("https://apps.apple.com/au/app/"),
    );
  assert.deepEqual(
    [...p.price.matchAll(/A\$([0-9.]+)/g)].map((x) => Math.round(+x[1] * 100)),
    p.minorUnits.slice(0, p.id === "memoirechoes" || qr ? 1 : 2),
  );
  const dir = sites[p.id];
  if (!process.argv[2] || !dir || (process.argv[3] && process.argv[3] !== dir)) continue;
  const root = resolve(process.argv[2], dir);
  const data = {
    name: p.name,
    title: p.name + " · " + p.category,
    summary: p.summary,
    difference: p.difference,
    price: p.price,
    conditions: p.conditions,
    requirements: p.requirements,
    access: p.access,
    site: p.site,
    action: p.action,
    images: p.images,
    ...(qr ? {memberships:p.memberships, channels:p.channels, video:p.video} : {}),
  };
  const schema = {
    "@context": "https://schema.org",
    "@type":
      p.division === "Games"
        ? ["SoftwareApplication", "VideoGame"]
        : "SoftwareApplication",
    name: p.name,
    url: p.site,
    applicationCategory:
      p.division === "Games"
        ? "GameApplication"
        : {
            cash: "FinanceApplication",
            memoirechoes: "LifestyleApplication",
            tara: "HealthApplication",
            grocerymaster: "ShoppingApplication",
          }[p.id] || "UtilitiesApplication",
    operatingSystem: p.requirements,
    description: p.summary + " " + p.difference,
    ...(p.store ? { downloadUrl: p.store, softwareVersion: p.channels.find(c=>c.url===p.store).version } : {}),
    ...(p.model === "Free"
      ? {
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "AUD",
            url: p.access,
          },
        }
      : {}),
  };
  const target = join(root, "commerce.json");
  writeFileSync(target, JSON.stringify({ ...data, schema }, null, 2) + "\n");
  const media = join(
    root,
    dir === "time" ? "dist" : dir === "simply" ? "" : dir === "dunny" ? "dist" : "public",
    "collection",
  );
  mkdirSync(media, { recursive: true });
  for (const im of p.images) {
    const file = basename(im.src);
    copyFileSync(repo + "/public" + im.src, join(media, file));
    if (qr && file.endsWith(".png")) {
      copyFileSync(join(repo, "public/thumb", file + ".webp"), join(media, file + ".webp"));
    }
  }
}
console.log(records.length, "approved records validated");

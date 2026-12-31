import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync as read, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
const records = JSON.parse(read("registry/products.json", "utf8"));
const html = (slug) =>
  read(".next/server/app/" + (slug || "index") + ".html", "utf8");
const now = records.filter((p) => p.availability === "Available Now");
test("registry validation and commercial scope", () => {
  execFileSync(process.execPath, ["registry/export-products.mjs"]);
  assert.equal(now.length, 14);
  assert.equal(now.filter((p) => p.store).length, 9);
  const t = records.find((p) => p.id === "teams");
  assert.equal(t.technical, "Operational");
  assert.equal(t.availability,"Business Solutions");
  assert.equal(t.price,"Free");
  assert.match(t.conditions,/registration is closed/);
  assert.equal(t.access,"https://gamateams.gamadynamics.com.au/about-teams");
  assert.match(t.enquiry,/^mailto:/);
  assert.equal(t.signIn, "https://gamateams.gamadynamics.com.au/login");
  assert(!records.some((p) => p.id === "michael" || p.id === "gama-qa"));
});
test("actual initial HTML has direct product links, prices, product art and terms", () => {
  const body = html("apps").split("<script>self.__next_f")[0];
  for (const p of now) {
    assert(body.includes('href="' + p.access + '"'), p.id);
    assert(body.includes(p.name));
    assert(body.includes(p.price));
    assert(p.images.every((im) => existsSync("public" + im.src)));
  }
  assert(!body.includes("6829224503"));
  for (const p of now.filter((p) => p.featured))
    assert(html("").includes('href="' + p.access + '"'));
});
test("existing routes, new routes and retained direct links", () => {
  for (const route of [
    "",
    "apps",
    "archive",
    "archive/cashcast-native",
    "ideas",
    "security",
    "incubation",
    "software",
    "software/teams",
    "games",
    "support",
    ...[
      "cashcast",
      "coco",
      "gama-console",
      "gama-demo",
      "gama-qa",
      "grocerymaster",
      "identity",
      "memoir",
      "michael",
      "pvdassistant",
      "tara",
      "timescope",
      "wayline",
      "wayline/manager",
    ].map((i) => "incubation/" + i),
  ]) {
    const body = html(route);
    assert.equal((body.match(/<h1[ >]/g) || []).length, 1, route);
    assert(body.includes('rel="canonical"'), route);
    assert.doesNotMatch(
      body,
      /party-pilot|Michael the Serial Hunter|GAMA QA|michael\.gamadynamics|memoir\.gamadynamics\.com\//i,
    );
  }
  for (const slug of [
    "cashcast",
    "grocerymaster",
    "tara",
    "timescope",
    "memoir",
  ])
    assert(html("incubation/" + slug).includes("Available Now"));
  assert(!existsSync(".next/server/app/product-previews/cashcast.html"));
});
test("client chunks carry no reserved projects", () => {
  const base = ".next/static/chunks/";
  for (const name of readdirSync(base).filter((s) => s.endsWith(".js"))) {
    assert.doesNotMatch(
      read(base + name, "utf8"),
      /party-pilot|Michael the Serial Hunter|GAMA QA|michael\.gamadynamics|gama-qa/i,
    );
  }
});
test("QR web memberships and its published app remain accessible", () => {
  const qr = records.find(p => p.id === "qr");
  assert.deepEqual(qr.memberships.map(t => t.monthly), [0,199,399,799,1999]);
  assert.deepEqual(qr.memberships.map(t => t.dynamic), [0,2,10,40,150]);
  for (const path of ["", "apps", "software"]) {
    const body = html(path).split("<script>self.__next_f")[0];
    for (const plan of qr.memberships) assert(body.includes(plan.name));
    assert(body.includes("about.html#plans"));
    assert(body.includes(qr.store));
    assert(!/6829224503|6854174261|6854123873|6854034529/.test(body));
  }
});
test("game information, legal pages, restore target and exact Games artwork", () => {
  for (const suffix of ["", "/privacy", "/support"]) {
    const route="games/parachute"+suffix;
    assert(html(route).includes("https://gamadynamics.com.au/"+route));
  }
  assert(html("games/parachute/support").includes('id="restore"'));
  for (const route of ["","games","incubation","games/parachute"])
    assert(html(route).includes("/games/parachute/studio.png"));
  assert(read("public/games/parachute/studio.png").equals(read("docs/originals/games.png")));
  assert.equal(records.find(p=>p.id==="dunnymaster").division,"Games");
});

test("platform-specific discovery, publication boundaries and release links",()=>{
  const party=records.find(p=>p.id==="party"),qr=records.find(p=>p.id==="qr");
  assert.deepEqual(party.minorUnits,[1490,1990]);
  assert.deepEqual(qr.channels.map(c=>c.status),["Available Now","Available Now"]);
  assert.equal(qr.channels[1].url,qr.store);
  for(const path of ["","apps","games","incubation","software","software/teams","support"]){
    const h=html(path);
    assert.doesNotMatch(h,/GAMA Console|6854174261|6854123873|6854034529|6829224503|party-pilot/);
  }
  for(const path of ["apps","games"]){
    const h=html(path);
    for(const p of records.filter(p=>p.availability==="Coming Soon")){
      assert(!p.access && !p.store && h.includes(p.name) && h.includes(p.site));
    }
    assert(h.includes(party.access) && h.includes(party.price));
  }
  for(const path of ["games/parachute","games/aussie-rocket-bloke"]){
    assert.match(html(path),/VideoGame/);
    assert.match(html(path),/downloadUrl/);
    assert(html(path).includes(path.endsWith("parachute")?"6852587434":"6852956696"));
  }
  assert(!html("incubation/cashcast").includes("GAMA Console"));
  assert(html("incubation/gama-console").includes("noindex"));
  assert(!read(".next/server/app/sitemap.xml.body","utf8").includes("gama-console"));
});

test("published native channels and live browser channels have independent routes",()=>{
  const apps=html("apps").split("<script>self.__next_f")[0];
  for(const p of now) {
    for(const channel of p.channels) {
      if(channel.status==="Available Now") assert(apps.includes('href="'+channel.url+'"'),p.id);
      else assert.equal(channel.url,"");
    }
  }
  for(const id of ["kookawise","tinkerturns","fixdocket"]){
    const p=now.find(r=>r.id===id);
    assert.equal(p.store,"");
    assert.equal(p.channels[1].status,"Coming Soon");
    const tag=apps.match(new RegExp('<article [^>]*id="'+id+'"[^>]*>'))[0];
    assert(tag.includes('data-devices="Web"'));
  }
  assert.match(apps,/data-devices="iPhone iPad Web PWA"/);
  assert.match(apps,/data-devices="Web iPhone iPad"/);
  for(const id of ["rocket","wings","tinkerturns","party","dunnymaster"]){
    assert(html("games").includes('id="'+id+'"'));
  }
});
test("the studio links to eight films and keeps archived concepts out of the shop",()=>{
  const front=html("").split("<script>self.__next_f")[0];
  assert.equal(new Set(front.match(/urn:li:activity:[0-9]+/g)).size,8);
  assert.doesNotMatch(front,/<video|<iframe/);
  const lab=html("incubation").split("<script>self.__next_f")[0];
  assert.equal((lab.match(/PAUSED DEVELOPMENT/g)||[]).length,3);
  for(const page of ["","apps","software","games"]){
    assert.doesNotMatch(html(page),/SPEC OPS|Fight, Mate|Living a Life/);
  }
});

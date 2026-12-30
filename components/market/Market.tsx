/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  available,
  features,
  item,
  upcoming,
  contact,
  home,
  histories,
  planner,
  type Product,
} from "@/registry";
import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import { Filter, Menu } from "./Controls";
const nav = [
  ["Products", "/apps"],
  ["Software", "/software"],
  ["Games", "/games"],
  ["Lab", "/incubation"],
  ["Support", "/support"],
];
const brand = (
  <Link prefetch={false} href="/" className="brand">
    <img
      src="/thumb/logo.webp"
      alt="GAMA Dynamics home"
      width="164"
      height="56"
    />
  </Link>
);
const gamesMark = (
  <img
    className="games-logo"
    loading="lazy"
    src="/games/parachute/studio.png"
    alt="GAMA Games Division, a division of GAMA Dynamics"
    width="2172"
    height="724"
  />
);
export function meta(
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "website",
      url: path,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}
export function Schema({ value }: { value: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...value,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
function Frame({ path, children }: { path: string; children: ReactNode }) {
  const menu = (
    <nav aria-label="Main">
      {nav.map(([name, href]) => (
        <a
          href={href}
          key={href}
          aria-current={path === href ? "page" : undefined}
        >
          {name}
        </a>
      ))}
    </nav>
  );
  const name = nav.find((a) => path === a[1])?.[0] || "GAMA Teams";
  return (
    <div className="market">
      <a className="skip-site" href="#top">Skip to content</a>
      <header className="mast">
        <div className="wrap">
          {brand}
          {menu}
          <Menu>{menu}</Menu>
        </div>
      </header>
      {path === "/" ? (
        <Schema
          value={{
            "@type": "Organization",
            name: "GAMA DYNAMICS",
            url: home,
            logo: home + "/collection/logo.webp",
            email: contact.slice(7),
          }}
        />
      ) : (
        <Schema
          value={{
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "GAMA Dynamics",
                item: home + "/",
              },
              { "@type": "ListItem", position: 2, name, item: home + path },
            ],
          }}
        />
      )}
      <main id="top" tabIndex={-1}>{children}</main>
    </div>
  );
}
export function Bottom() {
  return (
    <footer className="market bottom" id="contact">
      <div className="wrap">
        {brand}
        <nav aria-label="Company">
          <Link prefetch={false} href="/#company">Company</Link>
          <a href="/software/teams">GAMA Teams</a>
          <a href="/security">Security</a>
          <a href="/support#legal">Privacy & terms</a>
          <a href="/incubation#journal">Journal</a>
          <a href={contact}>Contact</a>
        </nav>
      </div>
    </footer>
  );
}
const icon = (p: Product) =>
  p.icon.endsWith(".jpg") ? "/thumb/" + p.id + ".webp" : p.icon;
const thumb = (src: string) => "/thumb/" + src.split("/").pop() + ".webp";
const hue = (p: Product) => ({ "--hue": p.color }) as CSSProperties;
function Capsule({ p }: { p: Product }) {
  return (
    <a
      className="canister"
      href={p.access}
      style={hue(p)}
      aria-label={p.name + " · " + p.action}
    >
      <span className="glass">
        <b>{p.name.split(" GENESIS")[0]}</b>
        <img alt="" src={icon(p)} width="80" height="80" />
        <i />
      </span>
      <span className="ring" />
    </a>
  );
}
function Stage() {
  return (
    <div className="stage">
      {[features[1], features[0], features[2]].filter(Boolean).map((p) => (
        <Capsule p={p} key={p.id} />
      ))}
    </div>
  );
}
function CTA({ p }: { p: Product }) {
  return p.access ? (
    <a className="go" aria-label={p.action + " · " + p.name} href={p.access}>
      {p.action} <span aria-hidden>↗</span>
    </a>
  ) : null;
}
function Shots({ p }: { p: Product }) {
  return (
    <div className={"screens " + p.id}>
      {p.images.map((im) => (
        <a
          key={im.src}
          href={im.src}
          target="_blank"
          rel="noopener"
          aria-label={"Full size in a new tab · " + im.alt}
        >
          <img src={thumb(im.src)} alt={im.alt} loading="lazy" />
        </a>
      ))}
    </div>
  );
}
function Film({p}: {p:Product}) {
  return p.video ? <a href={p.video}>Watch {p.name} on LinkedIn ↗</a> : null;
}
function Platforms({p}: {p:Product}) {
  return p.channels.length === 1 ? <span>{p.requirements}</span> : <>
    {p.channels.map(c => <span key={c.devices.join()}>{c.devices.join(" & ")} · {c.status}</span>)}
  </>;
}
export function GameInfo({p}: {p:Product}) {
  return <Schema value={{
    "@type":"VideoGame", name:p.name, url:p.site,
    description:p.summary+" "+p.difference+" "+p.channels.map(c=>c.devices.join(" & ")+" · "+c.status).join(". ")+".",
    gamePlatform:p.channels.flatMap(c=>c.devices), image:home+(p.poster || p.images[2]).src,
    screenshot:p.images.map(x=>home+x.src),
    publisher:{"@type":"Organization",name:"GAMA Dynamics",url:home},
    ...(p.store && p.availability==="Available Now" ? {downloadUrl:p.store} : {})
  }} />;
}
function Panel({ p }: { p: Product }) {
  const related = available.find(
    (q) =>
      q.division === p.division &&
      q.id !== p.id &&
      (p.division === "Games" || q.platforms.some((d) => p.platforms.includes(d))),
  );
  return (
    <details className="proof">
      <summary aria-label={"Details for " + p.name}>Details</summary>
      <section>
        <h3>{p.problem}</h3>
        <p>
          <strong>Designed for</strong>{" "}
          {p.audience.startsWith("Mac")
            ? p.audience
            : p.audience.charAt(0).toLowerCase() + p.audience.slice(1)}
          .
        </p>
        <p>{p.difference}</p>
        <Shots p={p} />
        <p>{p.conditions}</p>
        {p.memberships && (
          <div className="plan-list">
            <h4>Australian web plans</h4>
            <p>Monthly, including GST. Editable codes require a paid plan.</p>
            <ul>
              {p.memberships.map(t => (
                <li key={t.name}>
                  <strong>{t.name}</strong>
                  <span>{t.monthly ? "A$" + (t.monthly/100).toFixed(2) : "Free"}</span>
                  <span>{t.dynamic} editable</span>
                </li>
              ))}
            </ul>
            <a href={p.site + "#plans"}>Compare all plan limits →</a>
            <a href={p.signIn}>My Account ↗</a>
            <a href={p.terms}>Membership terms ↗</a>
          </div>
        )}
        {related && (
          <p>
            Also explore <a href={"/apps#" + related.id}>{related.name}</a>
          </p>
        )}
        <div className="resource">
          <CTA p={p} />
          {p.site !== p.access && (
            <a href={p.site}>
              {p.id === "qr" ? "Explore the Studios" : "Product website"}
            </a>
          )}
          {p.id === "cash" && <><a href={planner}>Free planner</a><a href={p.signIn}>Email sign-in</a></>}
          <Film p={p} />
          {p.terms && p.terms!==p.privacy && !p.memberships && <a href={p.terms}>Terms</a>}
          <a href={p.support}>Support</a>
          {p.privacy && <a href={p.privacy}>{p.terms===p.privacy ? "Terms & privacy" : "Privacy"}</a>}
        </div>
      </section>
    </details>
  );
}
function Card({ p }: { p: Product }) {
  return (
    <article
      className="offer"
      style={hue(p)}
      id={p.id}
      data-devices={p.platforms.join(" ")}
    >
      <div className="identity">
        <img src={icon(p)} alt="" width="58" height="58" />
        <span className="badge">{p.availability}</span>
      </div>
      <h3 id={(p.id === "cash" ? "cashcast" : p.id) + "-name"}>{p.name}</h3>
      <p>{p.summary}</p>
      <div className="cost">
        <Platforms p={p} />
        <strong>{p.price}</strong>
        {p.id==="party" && <span>One 12-hour pass per group · Eligible regions</span>}
      </div>
      <div className="handoff">
        <CTA p={p} />
        <Panel p={p} />
      </div>
    </article>
  );
}
function Shelf({
  list,
  filter = false,
}: {
  list: Product[];
  filter?: boolean;
}) {
  const grid = (
    <div className="grid-offers">
      {list.map((p) => (
        <Card p={p} key={p.id} />
      ))}
    </div>
  );
  const schema = {
    "@type": "ItemList",
    itemListElement: list.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: p.site || p.access,
    })),
  };
  return (
    <>
      <Schema value={schema} />
      {filter ? (
        <Filter options={Array.from(new Set(list.flatMap((p) => p.platforms)))}>
          {grid}
        </Filter>
      ) : (
        grid
      )}
    </>
  );
}
function Section({
  title,
  children,
  id,
  link,
  label,
}: {
  title: string;
  children: ReactNode;
  id?: string;
  link?: string;
  label?: string;
}) {
  return (
    <section id={id} className="block wrap">
      <div className="section-head">
        <h2 id={id === "numbered-specimens" ? "inventory-title" : undefined}>
          {title}
        </h2>
        {link && <a href={link}>{label} →</a>}
      </div>
      {children}
    </section>
  );
}
function Business({ full = false }: { full?: boolean }) {
  const t = item("teams");
  return (
    <div className="work" id="teams" style={hue(t)}>
      <div>
        <span className="badge"><img src={t.icon} alt="" width="28" height="25" /> {t.availability}</span>
        {full ? <h1>{t.name}</h1> : <h2>{t.name}</h2>}
        <p><strong>{t.summary}</strong></p>
        <p>{t.requirements} · {t.conditions}</p>
        <div className="resource">
          <a className="go" href={t.signIn}>Sign in ↗</a>
          <a href={t.join}>Join by invitation</a>
          {full ? <a href={t.access}>Explore Teams ↗</a> : <a href="/software/teams">How it works →</a>}
        </div>
      </div>
      <a
        href={t.images[0].src}
        aria-label="See the demo production plan at full size"
      >
        <img
          src={t.images[0].src}
          alt={t.images[0].alt}
          loading={full ? "eager" : "lazy"}
        />
      </a>
    </div>
  );
}
function Soon({ compact = false }: { compact?: boolean }) {
  return (
    <div className="previews">
      {upcoming.map((p) => (
        <article key={p.id} id={p.id} style={hue(p)}>
          <div className="poster">
            <img
              loading="lazy"
              src={thumb((p.poster || p.images[2]).src)}
              alt={(p.poster || p.images[2]).alt}
            />
          </div>
          <div>
            <span className="badge">{p.availability}</span>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <strong><Platforms p={p}/></strong>
            {!compact && <><p>{p.difference}</p><p><b>{p.price}</b> {p.conditions}</p></>}
            <div className="resource">
              <a href={p.site}>Explore the game →</a>
              {!compact && <Film p={p} />}
            </div>
          </div>
          {!compact && <Shots p={p} />}
        </article>
      ))}
    </div>
  );
}
function DivisionLinks() {
  return (
    <div className="doors">
      <a href="/software">
        Software <span>Everyday tools & business platforms →</span>
      </a>
      <a href="/games">
        {gamesMark}
        <span>Games & simulations →</span>
      </a>
    </div>
  );
}
export function Front() {
  return (
    <Frame path="/">
      <div className="hero">
        <div className="wrap">
          <div className="pitch">
            <h1>
              Everyday apps.
              <br />
              <em>Serious play.</em>
            </h1>
            <p>
              Make a QR code, host a party game or plan your cash flow.
              Explore software and games from our Australian studio.
            </p>
            <div className="resource">
              <a className="go" href="/apps">
                Explore products →
              </a>
              <a href="/games">Browse games</a>
            </div>
            <a className="planner" href={planner}>
              Try the free fortnightly balance planner ↗
            </a>
          </div>
          <Stage />
        </div>
      </div>
      <div id="inventory">
        <Section
          title="Available now"
          link="/apps"
          label={"View all " + available.length}
          id="numbered-specimens"
        >
          <Shelf list={features} />
          {available.filter(p=>p.id==="wings" && !p.featured).map(p=>
            <div key={p.id} className="resource"><a href={p.site}>{p.name} · {p.requirements} →</a></div>
          )}
        </Section>
      </div>
      <div id="company">
        <Section title="Inside GAMA Dynamics" id="connected-products">
          <DivisionLinks />
        </Section>
      </div>
      <div className="wrap" id="systems">
        <Business />
      </div>
      <Section title="Coming Soon to Games" id="interfaces">
        <Soon compact />
      </Section>
      <div id="laboratory" className="lab-link wrap">
        <div id="evolution">
          <h2>Inside the Living Laboratory</h2>
          <p>
            See what we’re testing, what shipped and how our products took
            shape.
          </p>
          <div className="resource">
            <a href="/incubation">Explore the Lab →</a>
            <a href={item("wayline").site}>Public Preview · {item("wayline").name} →</a>
          </div>
        </div>
        <div className="bubbles" aria-hidden>
          <i />
          <i />
          <i />
        </div>
      </div>
      <div id="signature" className="wrap about">
        <p>
          GAMA Dynamics is an independent Australian studio. Our Software and
          Games divisions share one laboratory.
        </p>
        <a id="marketing" href={contact}>
          Contact the studio ↗
        </a>
      </div>
    </Frame>
  );
}
function CloneUtility() {
  const url = "https://gamaclone.gamadynamics.com.au/";
  return (
    <div className="work" id="gama-clone" style={{ marginTop: 28 }}>
      <div>
        <span className="badge">
          <img src="/collection/gama-clone-icon.png" alt="" width="28" height="25" />
          FREE · Professional utility
        </span>
        <h2>GAMA CLONE</h2>
        <p><strong>Clone. Restore. Deploy.</strong></p>
        <p>Copy disks, create and restore images, and verify backups offline.</p>
        <p>Under validation · Virtual demonstrations available. Downloads are pending hardware and licence checks.</p>
        <div className="resource"><a className="go" href={url}>Explore GAMA CLONE ↗</a></div>
      </div>
      <a href={url}><img src="/collection/gama-clone.png" alt="GAMA CLONE in a UEFI virtual machine" loading="lazy" width="1024" height="768" style={{ width: "100%", height: "auto" }} /></a>
    </div>
  );
}

export function Catalogue({ software = false }: { software?: boolean }) {
  const list = available.filter((p) => !software || p.division === "Software");
  return (
    <Frame path={software ? "/software" : "/apps"}>
      <div className={"band " + (software ? "sea" : "")}>
        <div className="wrap">
          <h1>
            {software ? "GAMA Software Division" : "Explore our products"}
          </h1>
          <p>
            {software
              ? "From planning your money to coordinating a production team."
              : "Choose your device and go straight to the app or website."}{" "}
            Prices in Australian dollars.
          </p>
        </div>
      </div>
      <div id="apps-content">
        <div className="legacy-target" id="ios-heading" />
        <div className="legacy-target" id="web-heading" />
        <Section title="Available now">
          <Shelf list={list} filter />
        </Section>
      </div>
      <div className="wrap">
        <Business />
        <CloneUtility />
      </div>
      <Section
        title={software ? "More from the studio" : "Coming Soon to Games"}
        link="/games"
        label="Games"
      >
        {software ? (
          <div className="resource">
            <a href={item("wayline").site}>Public Preview · {item("wayline").name} →</a>
            <a href="/incubation#experiments">Explore prototypes in the Lab →</a>
          </div>
        ) : (
          <Soon compact />
        )}
      </Section>
      {!software && (
        <p className="wrap retailer" id="coco-name">
          <a href={item("wayline").site}>Public Preview · {item("wayline").name} →</a><br />
          Looking for our retail project?{" "}
          <a href="/incubation/coco">Visit Coco the Llama →</a>
        </p>
      )}
    </Frame>
  );
}
export function Games() {
  return (
    <Frame path="/games">
      <div className="game-band">
        <div className="wrap">
          {gamesMark}
          <h1>Games & simulations</h1>
          <p>
            Host Project Party with friends, play DunnyMaster on your own or explore the games available on your device.
          </p>
        </div>
      </div>
      <Section title="Available Now">
        <Schema value={{"@type":"ItemList",name:"Games available now",itemListElement:available.filter(p=>p.division==="Games").map((p,i)=>({"@type":"ListItem",position:i+1,name:p.name,url:p.site}))}} />
        {available
          .filter((p) => p.division === "Games")
          .map((p) => (
            <div className="play" key={p.id}>
              <Card p={p} />
              <div>
                <Shots p={p} />
                <p>{p.difference}</p><p>{p.conditions}</p>
                <Film p={p} />
              </div>
            </div>
          ))}
      </Section>
      <Section title="Coming Soon">
        <Soon />
      </Section>
    </Frame>
  );
}
export function Teams() {
  const t=item("teams");
  return (
    <Frame path="/software/teams">
      <Schema value={{"@type":"WebApplication", name:t.name, url:t.site, applicationCategory:"BusinessApplication", operatingSystem:"Web browser", description:t.summary+" "+t.conditions, image:home+t.icon, screenshot:t.images.map(x=>home+x.src)}} />
      <div className="wrap leadwork">
        <Business full />
      </div>
      <Section title="From the shift plan to the next job">
        <div className="workflow">
          <div>
            <h3>Build a shift in the Dynamic Visual Planner</h3>
            <p>Import a spreadsheet or add work by hand. Check due dates, assign units on a timeline and publish the plan when the shift is ready.</p>
            <h3>Find gaps in Visual Inventory</h3>
            <p>Filter work units by assignment or blockage. See what still needs a worker before moving jobs around.</p>
            <h3>Follow the job on a phone</h3>
            <p>Workers open My Work, read instructions, start the next assignment and flag a blockage. They can capture a serial number when completing a unit.</p>
            <h3>Review operations</h3>
            <p>Check outstanding work, jobs at risk and overdue assignments in operational reports. Managers can set working hours, manage employees and send invitations.</p>
            <h3>Joining an existing business</h3>
            <p>Use your manager’s invitation and GAMA Identity. If you need an identity, <a href={t.register}>create your account</a> before joining. Creating an account does not open a new business.</p>
            <p>The screenshots use demonstration data. Contact us to ask about a walkthrough.</p>
            <div className="resource">
              <a className="go" href={t.enquiry}>Ask about a demo</a>
              <a href={t.support}>Team help</a>
              <a href={t.privacy}>Privacy</a>
              <a href={t.terms}>Free licence terms</a>
            </div>
          </div>
          <Shots p={item("teams")} />
        </div>
      </Section>
    </Frame>
  );
}
const records = [
  ["GAMA Identity", "identity"],
  ["Coco the Llama", "coco"],
  ["PVD Assistant", "pvdassistant"],
  ["GAMA Demo", "gama-demo"],
  ["WAYLINE", "wayline"],
  ["Manager simulation", "wayline/manager"],
];
export function Lab() {
  const instructor = item("instructor");
  const preview = item("wayline");
  return (
    <Frame path="/incubation">
      <div className="band prism">
        <div className="wrap">
          <h1>Living Laboratory</h1>
          <p>
            Experiments and releases from both divisions.{" "}
            <a href="#journal">Read the Innovation Journal ↓</a>
          </p>
        </div>
      </div>
      <Section title="Coming soon">
        <a className="lab-games" href="/games">
          {gamesMark}
          <span>Visit the Games Division →</span>
        </a>
        <Soon compact />
      </Section>
      <Section title="Experiments" id="experiments">
        <div className="experiment">
          <article>
            <span className="badge">{instructor.availability}</span>
            <h3>{instructor.name}</h3>
            <p>
              {instructor.difference} A training prototype for iPhone and iPad.
            </p>
          </article>
          <article>
            <span className="badge">{preview.availability}</span>
            <h3>{preview.name}</h3><p>{preview.summary}</p>
            <a href={preview.site}>{preview.action} →</a>
          </article>
        </div>
      </Section>
      <Section title="Released specimens" link="/apps" label="All products">
        <div className="graduates">
          {Object.entries(histories).map(([slug, k]) => {
            const p = item(k);
            return (
              <article key={k} style={hue(p)}>
                <Capsule p={p} />
                <strong>{p.name}</strong>
                <span>{p.availability}</span>
                <a href={"/incubation/" + slug}>Origin story →</a>
              </article>
            );
          })}
        </div>
      </Section>
      <Section title="Innovation Journal" id="journal">
        <p id="party"><strong>{item("party").name} · {item("party").availability}</strong>{" "}
          The shared-screen game has moved from pilot to public play. <a href={item("party").site}>Try three games free →</a>
        </p>
        <div className="journal">
          {[
            [
              "A book made of voices",
              "MemoirEchoes brings recordings and photographs together in The Living Book. Read a page at a time or export a PDF.",
              "memoir",
            ],
            [
              "Seeing a day on the Mac",
              "TimeScope turns application sessions into a timeline that stays on the Mac. Explore how the idea began.",
              "timescope",
            ],
            [
              "From a list to a shopping trip",
              "GroceryMaster connects the shared list to the shop, with a different view for the person in the aisle.",
              "grocerymaster",
            ],
          ].map(([title, copy, slug]) => (
            <a key={slug} href={"/incubation/" + slug}>
              <h3>{title} →</h3>
              <p>{copy}</p>
            </a>
          ))}
        </div>
      </Section>
      <Section title="Historical records" id="archive">
        <div className="resource">
          {records.map(([t, s]) => (
            <a href={"/incubation/" + s} key={s}>
              {t}
            </a>
          ))}
          <a href="/ideas">Ideas vault</a>
          <a href="/archive">Research archive</a>
          <a href="/archive/cashcast-native">CashCast native research</a>
        </div>
      </Section>
    </Frame>
  );
}
export function Support() {
  return (
    <Frame path="/support">
      <div className="band sea">
        <div className="wrap">
          <h1>Support & contact</h1>
          <p>
            For a product question or a business enquiry, email{" "}
            <a href={contact}>support@gamadynamics.com.au</a>. Leave out
            passwords and payment details.
          </p>
        </div>
      </div>
      <Section title="Product help & privacy" id="legal">
        <div className="directory">
          {[...available, item("teams"), ...upcoming].map((p) => (
            <article key={p.id}>
              <h3>{p.name}{p.availability==="Coming Soon" ? " · Coming Soon" : ""}</h3>
              <div className="resource">
                {p.site && <a href={p.site}>Website</a>}
                <a href={p.support}>Support</a>
                <a href={p.privacy}>{p.privacy===p.terms ? "Terms & privacy" : "Privacy"}</a>
                {p.terms && p.privacy!==p.terms && <a href={p.terms}>Terms</a>}
                {p.signIn && <a href={p.signIn}>Sign in</a>}
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section title="Accounts & billing">
        <p>
          For Apple subscriptions,{" "}
          <a href="https://apps.apple.com/account/subscriptions">
            manage renewals with Apple
          </a>
          . For CashCast, open Settings in your account. Cancelling a
          subscription does not delete an account.
        </p>
        <div className="resource">
          <a href="/security">GAMA Shield & security</a>
          <a href="/software/teams">GAMA Teams</a>
          <a href={contact}>Contact support</a>
        </div>
      </Section>
    </Frame>
  );
}
export function Released({ slug }: { slug: string }) {
  const p = item(histories[slug]);
  return (
    <aside className="market released" style={hue(p)}>
      <div className="wrap">
        <a href="/incubation">← Lab</a>
        <div>
          <strong>
            {p.name} · {p.availability}
          </strong>
          <p>{p.summary}</p>
          <p>
            {p.requirements} · {p.price}
          </p>
        </div>
        <CTA p={p} />
        {slug === "cashcast" && (
          <a href="https://cashcast.gamadynamics.com.au/tools/fortnightly-balance-planner">
            Try the free fortnightly planner
          </a>
        )}
        <a href="/apps">All products</a>
      </div>
    </aside>
  );
}

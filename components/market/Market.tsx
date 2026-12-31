/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  available,
  features,
  item,
  liveDevices,
  webGame,
  webChannel,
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
          <Link prefetch={false} href="/#interfaces">Films</Link>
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
function Crew() {
  return <div className="orbit" aria-hidden="true">
    <i /><i />
    <img src="/collection/crew.webp" width="1136" height="852" fetchPriority="high" alt="" />
  </div>;
}

function CTA({ p }: { p: Product }) {
  return <>
    {p.access && <a className="go" aria-label={p.action + " · " + p.name} href={p.access}>
      {p.action} <span aria-hidden>↗</span>
    </a>}
    {p.store && p.store !== p.access &&
      <a className="store" href={p.store} aria-label={"App Store · " + p.name}>App Store ↗</a>}
    {p.id === "wings" && webChannel.status === "Available Now" &&
      <a className="store" href={webChannel.url}>Play on web ↗</a>}
  </>;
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
  return p.video ? <a href={p.video} aria-label={"Watch on LinkedIn · "+p.name}>Watch on LinkedIn <span aria-hidden="true">↗</span></a> : null;
}
function Platforms({p}: {p:Product}) {
  return <>
    <span>{p.requirements}</span>
    {p.channels.slice(1).map(c => c.status !== "Available Now"
      ? <span key={c.devices.join()}>{c.devices.join(" & ")} · {c.status}</span>
      : null)}
    {p.id==="wings" && webChannel.status==="Available Now" &&
      <span>Web &amp; PWA · {webGame.demo && "Free basic jumps"}{webGame.sales && " · "+webGame.price+" once"}. Separate from Apple.</span>}
  </>;
}
export function GameInfo({p}: {p:Product}) {
  return <Schema value={{
    "@type":"VideoGame", name:p.name, url:p.site,
    description:p.summary+" "+p.difference+" "+p.channels.map(c=>c.devices.join(" & ")+" · "+c.status).join(". ")+".",
    gamePlatform:liveDevices(p), image:home+(p.poster || p.images[0]).src,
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
        <p className="distinction">{p.difference}</p>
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
          {p.site !== p.access && (
            <a href={p.site}>
              {p.id === "qr" ? "Explore the Studios" : "Product website"}
            </a>
          )}
          {p.id === "cash" && <><a href={planner}>Free planner</a><a href={p.signIn}>Email sign-in</a></>}
          {p.terms && p.terms!==p.privacy && !p.memberships && <a href={p.terms}>Terms</a>}
          <a href={p.support}>Support</a>
          {p.privacy && <a href={p.privacy}>{p.terms===p.privacy ? "Terms & privacy" : "Privacy"}</a>}
        </div>
      </section>
    </details>
  );
}
// Product covers are first-party screenshots, store artwork or in-game scenes.
const scenes: Record<string, [string,string]> = {
  tinkerturns: ["/collection/workshop.webp", "Pip with a toy aeroplane in the workshop"],
  wings: ["/collection/skydive.webp", "Parachutists descending over the hills at dawn"],
  rocket: ["/games/aussie-rocket-bloke/flight-wide.webp", "Gliding over Mock City at sunset"],
};
function Artwork({p}: {p:Product}) {
  const cover = scenes[p.id] || (["party","fixdocket","cash","qr","gamatimescope"].includes(p.id)
    ? [thumb(p.images[0].src),p.images[0].alt] : null);
  return <div className={"product-art art-"+p.id}>
    {cover ? <img className="scene" src={cover[0]} alt={cover[1]} loading="lazy"/> :
      p.images.slice(0,3).map(im =>
        <img key={im.src} src={thumb(im.src)} alt={im.alt} className="device" loading="lazy"/>)}
    <img className="stamp" src={icon(p)} alt="" loading="lazy" width="60" height="60"/>
  </div>;
}
function Card({ p, game = false }: { p: Product; game?: boolean }) {
  return (
    <article className={"release"+(game?" arcade":"")} style={hue(p)}
      id={p.id} data-devices={liveDevices(p).join(" ")}>
      <Artwork p={p}/>
      <div className="product-copy">
        <div className="kind">{p.category}</div>
        <h3 id={(p.id === "cash" ? "cashcast" : p.id) + "-name"}>{p.name}</h3>
        <p>{p.summary}</p>
        {game && <p>{p.difference}</p>}
        <div className="cost">
          <Platforms p={p} />
          <strong>{p.id==="wings" && "Apple · "}{p.price}</strong>
          {p.id==="party" && <span>One 12-hour pass per group · Eligible regions</span>}
        </div>
        <div className="handoff"><CTA p={p}/></div>
        <div className="extras">
          {(p.id==="wings" || p.id==="rocket") && <a href={p.site}>Game guide →</a>}
          <Film p={p}/>
        </div>
        <Panel p={p}/>
      </div>
    </article>
  );
}
function Shelf({
  list,
  filter = false,
  games = false,
}: {
  list: Product[];
  filter?: boolean;
  games?: boolean;
}) {
  const grid = (
    <div className={games ? "arcade-list" : "grid-offers"}>
      {list.map((p) => (
        <Card p={p} key={p.id} game={games} />
      ))}
    </div>
  );
  const schema = {
    "@type": "ItemList",
    itemListElement: list.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      description: p.summary,
      image: home + p.icon,
      url: p.site || p.access,
    })),
  };
  return (
    <>
      <Schema value={schema} />
      {filter ? (
        <Filter options={Array.from(new Set(list.flatMap(liveDevices)))}>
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
          <a className="go" href={t.signIn}>Try the demo or sign in ↗</a>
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
const identityFilm = "https://www.linkedin.com/feed/update/urn:li:activity:7543137986549559296/";
function Films() {
  const films = ["rocket","wings","party","qr","cash","grocerymaster","memoirechoes"].map(item).filter(p=>p.video);
  return <Section title="Studio films" id="interfaces">
    <p className="caption">Watch on LinkedIn · Short films from our founder</p>
    <div className="films">
      {films.map(p=><a href={p.video} key={p.id}>
        <img loading="lazy" src={icon(p)} alt="" width="42" height="42"/>
        <span>{p.name}</span><b aria-hidden="true">↗</b>
      </a>)}
      <a href={identityFilm}><span className="id-icon" aria-hidden="true">ID</span>
        <span>GAMA Identity</span><b aria-hidden="true">↗</b></a>
    </div>
  </Section>;
}
function ArchiveGallery() {
  const studies = [
    ["SPEC OPS: Infiltration","spec","Mara at the aircraft door","An airborne infiltration exercise from the flight simulator project."],
    ["Let’s Fight, Mate!","amira","Two fighters in the Sydney boxing study","A movement study with Amira, testing footwork and punches against the Sydney skyline."],
    ["Living a Life","living","Amira at home on Monday evening","A life simulator about finding time for work, family and rest in a single evening."],
  ];
  return <Section title="From the prototype archive" id="paused">
    <div className="studies">{studies.map(([name,src,alt,copy])=>
      <article key={src}>
        <a href={"/collection/"+src+".webp"} aria-label={"View still from "+name}><img loading="lazy" src={"/collection/"+src+".webp"} alt={alt}/></a>
        <strong>PAUSED DEVELOPMENT</strong>
        <h3>{name}</h3><p>{copy}</p>
      </article>)}</div>
  </Section>;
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
      <section className="launch">
        <div className="wrap">
          <div className="intro">
            <div className="eyebrow">Australian software &amp; games studio</div>
            <h1>Everyday apps.<br/><em>Serious play.</em></h1>
            <p>Plan your next payday, document a repair or take to the skies over Mock City. Find an app for your device or play right in your browser.</p>
            <div className="resource">
              <a className="go" href="/apps">Explore products →</a>
              <a className="game-button" href="/games">Play games <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <Crew/>
        </div>
      </section>
      <div id="inventory">
        <Section
          title="Available now"
          link="/apps"
          label={"View all " + available.length}
          id="numbered-specimens"
        >
          <Shelf list={[...features, item("rocket"), item("party"), item("cash")].filter(p => p.availability === "Available Now")} />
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
      <Films/>
      <div id="laboratory" className="lab-link wrap">
        <div id="evolution">
          <h2>Inside the Living Laboratory</h2>
          <p>
            See what we’re testing, what shipped and how our products took
            shape.
          </p>
          <div className="resource">
            <a href="/incubation">Explore the Lab →</a>
            <a href={planner}>Free fortnightly balance planner ↗</a>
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
          In Development · Free utility
        </span>
        <h2>GAMA CLONE</h2>
        <p><strong>Clone. Restore. Deploy.</strong></p>
        <p>Copy disks, create and restore images, and verify backups offline.</p>
        <p>In development · Watch the virtual demonstrations. Downloads are pending hardware and licence checks.</p>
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
      <Section title="More from the studio" link="/games" label="Games">
        <div className="resource">
          {software && <a href={item("wayline").site}>Public Preview · {item("wayline").name} →</a>}
          <a href="/incubation#experiments">Explore prototypes →</a>
          <Link prefetch={false} href="/#interfaces">Watch our short films →</Link>
        </div>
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
      <section className="arcade-intro">
        <div className="wrap">
          <div>
            {gamesMark}
            <h1>Pick your game.</h1>
            <p>Play in the browser or head to the App Store. Choose a platform to see what you can play today.</p>
            <div className="resource">
              <a className="go" href={item("tinkerturns").access}>Play TinkerTurns ↗</a>
              <a href="#games-list">Browse games ↓</a>
            </div>
          </div>
          <img src="/collection/workshop.webp" alt="Pip building a toy plane in TinkerTurns" fetchPriority="high" width="1180" height="460"/>
        </div>
      </section>
      <Section title="Available now" id="games-list">
        <Shelf list={["rocket","wings","tinkerturns","party","dunnymaster"].map(item).filter(p=>p.availability==="Available Now")} filter games/>
      </Section>
      <div className="lab-link wrap lab-stop">
        <div><div className="eyebrow">PAUSED DEVELOPMENT</div><h2>Inside the Games Lab</h2><p>See stills from three game prototypes in our archive.</p>
          <a href="/incubation#paused">Visit the archive →</a></div>
        <img loading="lazy" src="/collection/living.webp" width="1040" height="480" alt="A life simulator scene with Amira at home on Monday evening"/>
      </div>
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
      <Section title="In the studio">
        <a className="lab-games" href="/games">
          {gamesMark}
          <span>Visit the Games Division →</span>
        </a>
        <div className="resource"><a href="#paused">Paused game projects ↓</a><Link prefetch={false} href="/#interfaces">Studio films →</Link></div>
      </Section>
      <Section title="Experiments" id="experiments">
        <div className="experiment">
          <article>
            <img loading="lazy" className="shift-icon" src="/collection/nomore.webp" width="64" height="64" alt=""/>
            <span className="badge">In Development</span>
            <h3>NoMoreShift</h3>
            <p>Turn a roster screenshot into a calendar and check which shifts changed. In development for iPhone, iPad and Apple silicon Macs.</p>
          </article>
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
      <ArchiveGallery/>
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
        <p id="wings"><strong>Parachute: Earn Your Wings</strong> · Australia joins the national profiles. <a href={item("wings").site}>Compare web and Apple editions →</a></p>
        <p id="rocket"><strong>Aussie Rocket Bloke</strong> · Mock City is open on iPhone and iPad. <a href={item("rocket").site}>Meet TARVIS →</a></p>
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
          {[...available, item("teams")].map((p) => (
            <article key={p.id}>
              <h3>{p.name}{p.availability==="Coming Soon" ? " · Coming Soon" : ""}</h3>
              <div className="resource">
                {p.site && <a href={p.site}>Website</a>}
                {p.store && <a href={p.store}>App Store</a>}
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
          <a href={identityFilm}>Watch GAMA Identity on LinkedIn ↗</a>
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

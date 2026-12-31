import Image from "next/image"
import Link from "next/link"
import { GameInfo } from "@/components/market/Market"
import { item, webChannel, webGame } from "@/registry"
import { pageInfo } from "./content"
import styles from "./game.module.css"

export const metadata=pageInfo("Parachute: Earn Your Wings | GAMA Games Division","Explore skydiving on the web, iPhone and iPad. Check each edition, restore your web purchase or install the game.")
export default function Parachute() {
  const game = item("wings")
  return <>
    <GameInfo p={game} />
    <section className={styles.cover}>
      <div>
        <small>{game.requirements} · {game.availability}</small>
        <h1>Parachute<span>Earn Your Wings</span></h1>
        <p>{game.summary}</p>
        <p>{game.difference}</p>
        <p><strong>Apple · {game.price}</strong></p>
        {game.store && game.availability==="Available Now" && <a className={styles.apple} href={game.store}>Open the App Store ↗</a>}
        <section className={styles.web} aria-label="Web edition">
          <small>Web &amp; PWA · {webChannel.status}</small>
          <h2>{webGame.sales || webGame.demo ? "Play in your browser" : "Web account and purchase recovery"}</h2>
          <p>{webGame.sales && <>{webGame.price} once for the full web game, including applicable tax. </>}Restore with the GAMA account used for the web purchase. Apple purchases stay separate.</p>
          {webGame.classification.mark && <p>{webGame.classification.mark} · {webGame.classification.advice}</p>}
          <div className={styles.links}>
            {webGame.sales && <a className={styles.purchase} href={webGame.base+"?action=buy"}>Buy for {webGame.price}</a>}
            <a href={webGame.base+"?action=play"}>{webGame.demo ? "Play Basic free" : "Play"}</a>
            <a href={webGame.base+"?action=install"}>Install</a>
            <a href={webGame.base+"?action=restore"}>Restore purchase</a>
            {webGame.terms && <a href={webGame.terms}>Terms</a>}
          </div>
          {!webGame.sales && <p>New web purchases are currently unavailable.</p>}
        </section>
        <div className={styles.links}>
          {game.video && <a href={game.video}>Watch the trailer on LinkedIn ↗</a>}
          <Link href="/games/parachute/support">Game support ↗</Link>
          <Link href="/games/parachute/privacy">Privacy policy ↗</Link>
        </div>
      </div>
      <Image unoptimized priority src="/games/parachute/skies.jpg" width={1024} height={1536} alt="A transport aircraft and parachutists above the hills at sunrise"/>
    </section>
    <article>
      <h2>From the exit light to the landing zone</h2>
      <p>{game.conditions}</p>
      <div className={styles.shots}>
        {game.images.map(im=><a key={im.src} href={im.src}><Image unoptimized src={"/thumb/"+im.src.split("/").pop()+".webp"} width={520} height={1126} alt={im.alt}/></a>)}
      </div>
      <div className={styles.links}><Link href="/games">Explore all games →</Link></div>
    </article>
    <section className={styles.grid}>
      <div><small>Player records</small><h2>Local careers</h2><p>Each national profile has its own progress on this device. Switching back restores that career. Deleting the app removes local records. <Link href="/games/parachute/privacy">How data is stored →</Link></p></div>
      <div><small>Purchase support</small><h2>Full Game Unlock</h2><p>Use GAMA to restore the web edition or your Apple Account for iPhone and iPad. It does not restore local jump records or award qualifications. <Link href="/games/parachute/support#restore">Restoration instructions →</Link></p></div>
    </section>
    <article><p>Parachute is an independent entertainment game with no military affiliation. Training, qualifications and certificates are fictional and have no real-world validity.</p></article>
  </>
}

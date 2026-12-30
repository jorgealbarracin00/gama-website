import Image from "next/image"
import Link from "next/link"
import { GameInfo } from "@/components/market/Market"
import { item } from "@/registry"
import { pageInfo } from "./content"
import styles from "./game.module.css"

export const metadata=pageInfo("Parachute: Earn Your Wings | GAMA Games Division","A skydiving simulation for iPhone and iPad. Preview qualifying jumps, freefall and Jumpmaster, and compare the planned free game and full unlock.")
export default function Parachute() {
  const game = item("wings")
  return <>
    <GameInfo p={game} />
    <section className={styles.cover}>
      <div>
        <small>{game.availability} · {game.requirements}</small>
        <h1>Parachute<span>Earn Your Wings</span></h1>
        <p>{game.summary}</p>
        <p>{game.difference}</p>
        <p><strong>{game.price}</strong></p>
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
      <div><small>Purchase support</small><h2>Full Game Unlock</h2><p>Restoring an existing purchase checks access with Apple. It does not restore local jump records or award qualifications. <Link href="/games/parachute/support#restore">Restoration instructions →</Link></p></div>
    </section>
    <article><p>Parachute is an independent entertainment game with no military affiliation. Training, qualifications and certificates are fictional and have no real-world validity.</p></article>
  </>
}

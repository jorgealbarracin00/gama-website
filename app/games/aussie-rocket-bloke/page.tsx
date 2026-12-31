import Image from "next/image"
import Link from "next/link"
import { item } from "@/registry"
import {GameInfo,meta} from "@/components/market/Market"
const base="/games/aussie-rocket-bloke"
const details=meta(base,"Aussie Rocket Bloke | GAMA Games Division","Explore Mock City by wing, parachute, rockets or inflatable duck. An Australian comedy adventure for iPhone and iPad.")
const images=[{url:base+"/flight-wide.webp",alt:"Flying over Mock City at sunset"}]
export const metadata={...details,openGraph:{...details.openGraph,images},twitter:{...details.twitter,images}}
export default function Page() {
  const game=item("rocket")
  return <>
    <GameInfo p={game}/>
    <header>
      <div><small>{game.availability} · {game.requirements}</small>
        <h1>Aussie Rocket Bloke</h1>
        <h2>One city. Endless nonsense.</h2>
        <p>There’s a meteor heading for Mock City and somebody’s washing is still on the line. You decide which emergency comes first.</p>
        <p><strong>{game.price}</strong></p>
        {game.store && <a href={game.store}>Open the App Store ↗</a>}
        <Link href="#access">How the trial works</Link>
        {game.video && <p><a href={game.video}>Watch on LinkedIn ↗</a></p>}
      </div>
      <Image unoptimized priority src={base+"/flight-wide.webp"} width={2868} height={1320} alt="Gliding over Mock City towards the harbour at sunset"/>
    </header>
    <section aria-label="Gameplay screenshots">
      {[
        ["Duck","Take a dip","Splash down, take a swim or unfold the Duck Ski and skim along the harbour."],
        ["Live","Answer the call","Chase the Golden Ibis or lend a hand on the street. TARVIS has directions. You have the controls."],
        ["Level","Beat the arcade","Discover short arcade challenges around town. Clear the final level and add a win to your record."]
      ].map(([shot,title,line])=><figure key={shot}><Image unoptimized src={base+"/"+shot+".jpg"} width={1500} height={694} alt={title+" in the game"}/><figcaption><h2>{title}</h2><p>{line}</p></figcaption></figure>)}
    </section>
    <article id="access">
      <small>Available now · iOS and iPadOS 18 or later</small>
      <h2>Seven days in Mock City</h2>
      <p>Download the game for free. Activate the free 7-day Trial through Apple for seven consecutive days with the full Australian game, including rockets, films and arcades.</p>
      <p>When the trial ends, play stops and your progress stays on that device. Continue with a single optional Full Game Unlock at the Australian price shown above. Apple displays the local price before you confirm. No automatic charge, subscription or ads.</p>
      <p>Play in landscape. Voices include AI-generated performances.</p>
      <Link href={base+"/support"}>Read the FAQ and get support →</Link>
    </article>
  </>
}

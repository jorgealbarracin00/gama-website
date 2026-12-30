import { webGame } from "@/registry"
import Link from "next/link"
import { Contact, pageInfo } from "../content"
export const metadata=pageInfo("Game support | Parachute: Earn Your Wings","Restore Full Game Unlock, manage your airborne career and contact GAMA Dynamics support.","/support")
export default function Support(){
  return <article>
    <small>Parachute · Earn Your Wings</small><h1>Game support</h1>
    <p>Contact GAMA Dynamics at <Contact/> or open <strong>Settings → Contact Support</strong> in the game. Include your device model, iOS or iPadOS version, game version and what happened. Please keep passwords, payment information and verification codes private.</p>
    <h2 id="restore">Restore a web purchase</h2>
    <ol>
      <li>Connect to the internet and <a href={webGame.base+"?action=restore"}>sign in with the GAMA account used at checkout</a>. Choose Restore purchase.</li>
      <li>Choose Play now. If a payment is pending, check again later. Do not pay again.</li>
      <li>For offline play, open <a href={webGame.base+"?action=install"}>Install &amp; offline</a>, choose Download / repair files and wait for Ready to play offline. Install from your browser menu if prompted. Open the installed app online once to check access.</li>
    </ol>
    <p>In a new browser, restore again for free. Export your career before clearing storage. To request web billing help or a refund, contact <Contact/> with your order reference. Full refunds and lost disputes remove access when the game reconnects.</p>
    <h2>Restore on iPhone or iPad</h2>
    <ol>
      <li>Connect to the internet. Check that Media &amp; Purchases uses the same Apple Account that bought the game upgrade.</li>
      <li>From Career, open Settings using the gear icon.</li>
      <li>Under Full Game, tap <strong>Restore Purchases</strong> and follow Apple’s prompts. Look for <strong>Full Game</strong> as your edition.</li>
    </ol>
    <p>Restoring an existing purchase is free. If the edition stays Free, check your <a href="https://support.apple.com/118212">Apple purchase history</a>. Allow any pending approval to finish. You can retry later if the store is unavailable. Contact us before attempting another purchase.</p>
    <h2>Frequently asked questions</h2>
    <details open><summary>What can I play for free?</summary><p>Complete Basic Airborne School and five successful qualification jumps, earn your wings and keep jumping with the free equipment. Basic jumps are unlimited. Try the short Free Fall preview from Jump.</p></details>
    <details><summary>Why is an advanced qualification still locked?</summary><p>Full Game Unlock opens the courses. Select the qualification in School to see its prerequisites and outstanding exercises. Each national career progresses separately.</p></details>
    <details><summary>Where are my wings after changing country?</summary><p>Switch back to your previous country in Settings on the same installation to resume that career. A new country starts at Recruit.</p></details>
    <details><summary>Does restoring a purchase recover my records?</summary><p>Restore Purchases recovers the unlock only. Careers and records are stored locally. Deleting the app or resetting your career can remove them. Save important certificates before making changes.</p></details>
    <details><summary>Can I clear my jump log and keep my wings?</summary><p>Settings → Clear Records removes histories across all profiles and keeps your qualifications. Reset Career also clears progression. Neither action cancels a purchase.</p></details>
    <details><summary>How do I report a sound issue?</summary><p>Check Environmental audio, Music &amp; Audio levels and the device’s audio output. Menu music pauses during flights. If all sounds disappear, tell us which screen you were using and whether you had changed headphones or received a call.</p></details>
    <details><summary>Who handles billing?</summary><p>Apple processes native app purchases. Stripe processes web purchases. Visit <a href="https://reportaproblem.apple.com/">Apple’s purchase support</a> for billing or refund requests.</p></details>
    <p><Link href="/games/parachute/privacy">Read the privacy policy →</Link></p>
  </article>
}

import {meta} from "@/components/market/Market"
export const metadata=meta("/games/aussie-rocket-bloke/support","Aussie Rocket Bloke support | GAMA Dynamics","Get help with flight, progress, trial activation, purchases and restoring access.")
export default function Support() {
  return <article>
    <small>Aussie Rocket Bloke · Support</small><h1>How can we help?</h1>
    <p>Email <a href="mailto:support@gamadynamics.com.au?subject=Aussie%20Rocket%20Bloke">support@gamadynamics.com.au</a> or open Settings → Help &amp; support → Report a problem in the game. Review the draft before sending it. Include your device model, game version and what happened. Leave out passwords, payment details and private images.</p>
    <h2>Frequently asked questions</h2>
    <p>The game is in testing. Purchase instructions describe the planned App Store version.</p>
    {[
      ["How do I start flying?","On a high roof, tap JUMP and then WING. Pull one rail to steer or both to climb. Tap CHUTE before landing. Flight School is under Help & support."],
      ["How do I get out of the water?","Paddle towards shore, unfold DUCK SKI for a faster ride or launch with ROCKET if you have fuel."],
      ["When does the trial start?","Choose Settings → Purchases, check the price and activate the free 7-day Trial with Apple. It lasts seven consecutive days from the original activation. After expiry, play stops and progress stays on your device. Resetting the game won’t renew the trial."],
      ["Will Apple charge me automatically?","No. Full Game Unlock is a separate, optional one-time payment for permanent access to the Australian game. The planned Australian price is A$4.99. Check the local Apple price before buying."],
      ["How do I restore purchases?","Use the same Apple Account for Media & Purchases. Connect to the internet, open Settings → Purchases and tap Restore Purchases. Restoration recovers access or any remaining trial time. Your local progress is separate."],
      ["What if a purchase is pending?","Wait for Apple or family approval. If the purchase is complete, reopen the game and try Restore Purchases. For billing or refund requests, use Apple’s Report a Problem service."],
      ["Can I play offline?","Game content is installed locally. Activation, purchases, restoration and support need a connection. Apple may need to refresh your access."],
      ["Where is my save?","Progress is local to this device. Pause before leaving. Deleting the app or resetting all progress can erase records, so contact support before reinstalling to fix a problem."]
    ].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    <p><a href="https://reportaproblem.apple.com/">Apple billing and refunds ↗</a></p>
  </article>
}

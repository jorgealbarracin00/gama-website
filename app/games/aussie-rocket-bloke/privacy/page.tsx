import styles from "../city.module.css"
import {meta} from "@/components/market/Market"
export const metadata=meta("/games/aussie-rocket-bloke/privacy","Aussie Rocket Bloke privacy | GAMA Dynamics","How local game progress, Apple purchases and optional support messages are handled.")
export default function Privacy() {
  return <article className={styles.privacy}>
    <small>Aussie Rocket Bloke · 28 December 2026</small><h1>Privacy policy</h1>
    <p>This policy covers the Aussie Rocket Bloke game for iPhone and iPad, provided by GAMA Dynamics in Australia.</p>
    <h2>On your device</h2>
    <p>Settings, flight checkpoints, equipment, scores, achievements and discoveries are saved locally. Use Settings → Save data to manage progress. Removing the app can delete local data. Device backups depend on your Apple settings.</p>
    <p>Gameplay requires no GAMA account. We use no in-game advertising, third-party analytics or cross-app tracking. Synthetic voices and other pre-produced content run locally. The game sends no gameplay to an AI provider.</p>
    <h2>Apple services</h2>
    <p>Apple handles trial activation, purchases, restoration and any refunds. The game checks Apple’s signed purchase information on your device to determine access. We do not receive your card details. Apple may process store activity, device backups and diagnostics under your settings and <a href="https://www.apple.com/legal/privacy/">Apple’s privacy policy</a>.</p>
    <h2>When you contact us</h2>
    <p>Sending an email is optional. You can edit or discard the draft. We receive your address, message and any device information, diagnostics or attachments you send. We use that information to respond, investigate and resolve the issue. Please leave out sensitive information.</p>
    <p>Our mail providers may process correspondence to deliver and store it. We keep support correspondence as needed to handle your enquiry and meet legal obligations. We do not sell it or use it for advertising. External links open separate services under their own privacy terms.</p>
    <h2>Questions and requests</h2>
    <p>For access, correction, deletion or privacy complaints, write to <a href="mailto:support@gamadynamics.com.au">support@gamadynamics.com.au</a>. Tell us which correspondence your request concerns. We may need to confirm your identity before responding.</p>
  </article>
}

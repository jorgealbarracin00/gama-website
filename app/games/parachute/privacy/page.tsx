import styles from "../game.module.css"
import Link from "next/link"
import { Contact, pageInfo } from "../content"
export const metadata=pageInfo("Privacy policy | Parachute: Earn Your Wings","How Parachute stores careers, uses optional permissions and checks purchases with Apple.","/privacy")
export default function Privacy(){
  return <article className={styles.privacy}>
    <small>Parachute · Earn Your Wings</small><h1>Privacy policy</h1>
    <p>Effective 27 December 2026 · Version 1.0 · GAMA Dynamics</p>
    <p>For web purchases, GAMA Identity authenticates your account. GAMA stores your account identifier and order, payment, country, tax, refund and dispute records to deliver access, prevent duplicate payments, support restoration and meet recordkeeping obligations. Stripe hosts checkout and handles billing details. Card numbers stay with Stripe. Read <a href="https://stripe.com/privacy">Stripe’s privacy policy</a>.</p>
    <p>The web game stores a browser key, signed offline access, game files and career data locally. Sign out before sharing a device. Clearing browser storage removes the local copy. Your account can restore ownership, but cannot recover a deleted career. Contact <Contact/> about your web records.</p>
    <h2>Apple edition</h2>
    <p>Parachute: Earn Your Wings is an offline game for iPhone and iPad. You do not need a GAMA account. The game does not send your profile, jump history or gameplay to GAMA Dynamics. It has no advertising, third-party analytics SDKs or cross-app tracking. We do not sell personal information.</p>
    <h2>On your device</h2>
    <p>The game stores your chosen player name, country profiles, training, qualifications, achievements, flight and operation records, settings and equipment preferences in its local storage. This lets you continue playing. A nickname is sufficient. The chosen country is a game setting. We do not request your location.</p>
    <p>These records remain on the device until you remove them. Settings → Clear Records clears histories and statistics while preserving qualifications. Reset Career also removes career progress and awards. Deleting the app removes its local data. Device backups may retain copies under your Apple backup settings. There is no GAMA cloud save service.</p>
    <h2>Optional controls and exports</h2>
    <p>If enabled, motion controls use device movement locally while you play. You can turn them off in Settings. The game uses Apple’s system audio and speech features for game sounds and dialogue. It does not record your microphone.</p>
    <p>When you choose to save a certificate, the game can ask to add an image to Photos. It does not need to read your photo library. A certificate may show your player name and awards. Sharing or exporting sends the file to the destination you select. Delete copies separately in Photos, Files or the receiving service. You can manage permissions in device Settings.</p>
    <h2>Purchases and Apple services</h2>
    <p>Apple processes the optional one-time purchase. StoreKit supplies product information, local pricing and signed transactions so the app can check, restore or revoke access. We do not receive your card details or Apple Account password. Deleting local records has no effect on ownership. Apple may process purchases, diagnostics and backups under your settings and <a href="https://www.apple.com/legal/privacy/">Apple’s privacy policy</a>.</p>
    <h2>Support and this website</h2>
    <p>If you email us, GAMA Dynamics receives your email address, message and any attachments you choose to include. We use this information to respond to your request and resolve the issue. Our email provider is Apple iCloud Mail. Vercel hosts these pages and may process IP addresses and request information for delivery and security. These are separate from gameplay.</p>
    <p>We keep support correspondence only as long as needed to resolve the issue and meet legal obligations. For questions or requests to access, correct or delete support correspondence, contact <Contact/>. Please do not send passwords or payment details. We cannot access or recover local careers from our servers.</p>
    <p>We will post changes to this policy here. <Link href="/games/parachute/support">Visit game support →</Link></p>
  </article>
}

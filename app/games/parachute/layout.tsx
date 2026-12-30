import Image from "next/image"
import Link from "next/link"
import styles from "./game.module.css"

export default function GameLayout({children}: {children:React.ReactNode}) {
  return <div className={styles.game}>
    <nav aria-label="Parachute">
      <Link href="/games/parachute"><Image src="/games/parachute/icon.png" width={42} height={42} alt="" unoptimized/>PARACHUTE</Link>
      <div><Link href="/games/parachute/support">Support</Link><Link href="/games/parachute/privacy">Privacy</Link></div>
    </nav>
    <main>{children}</main>
    <aside><Image unoptimized src="/games/parachute/studio.png" width={2172} height={724} alt="GAMA Games Division, a division of GAMA Dynamics"/></aside>
  </div>
}

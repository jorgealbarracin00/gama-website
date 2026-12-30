import Link from "next/link"
import styles from "./city.module.css"
const base="/games/aussie-rocket-bloke"
export default function City({children}:{children:React.ReactNode}) {
  return <div className={styles.city}>
    <nav aria-label="Game information"><Link href="/games">GAMA Games Division</Link><div>
      <Link href={base}>The game</Link><Link href={base+"/support"}>Support</Link>
      <Link href={base+"/privacy"}>Privacy</Link><Link href={base+"/terms"}>Terms</Link>
    </div></nav>
    <main>{children}</main>
    <aside>Made in Australia by GAMA Games Division, a division of GAMA Dynamics. <a href="mailto:support@gamadynamics.com.au">support@gamadynamics.com.au</a></aside>
  </div>
}

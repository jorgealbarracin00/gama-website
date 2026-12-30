import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './security.module.css';

export const metadata: Metadata = { alternates: {canonical:'/security'},
  title: 'Security & privacy | GAMA Dynamics',
  description: 'GAMA Shield: our practical security and privacy framework, verified product protections and honest limitations.',
};

const protections = [
  ['Access checked at the server', 'GAMA Teams checks the current account session, business membership, product access and workspace permission before providing protected information.'],
  ['Business records kept separate', 'Organisation-scoped database controls, restricted application access and tested boundaries help keep one business’s records separate from another’s.'],
  ['Encrypted connections', 'The web application uses HTTPS. The operational database connection has verified TLS protection. Our hosting providers document encryption at rest under provider-managed keys.'],
  ['Careful change and recovery', 'Versioned database changes, regression checks and encrypted operational archives support controlled releases. A restoration rehearsal has been demonstrated; this is not a recovery-time guarantee.'],
];

export default function SecurityPage() {
  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#security-content">Skip to security information</a>
      <header className={styles.header}>
        <Link href="/" className={styles.brand}>GAMA <span>DYNAMICS</span></Link>
        <a href="mailto:support@gamadynamics.com.au">Contact us</a>
      </header>
      <main id="security-content" className={styles.main}>
        <section className={styles.hero} aria-labelledby="security-title">
          <span className={styles.shield} role="img" aria-label="GAMA Shield outline" />
          <p className={styles.eyebrow}>GAMA SHIELD</p>
          <h1 id="security-title">Your trust.<br />Our responsibility.</h1>
          <p className={styles.lead}>Our commitment to your security and privacy.</p>
          <p>We are a small independent software company. We earn trust through responsible engineering, clear information and continuous improvement.</p>
          <p className={styles.review}>Last reviewed 4 December 2026</p>
        </section>

        <nav className={styles.navigation} aria-label="Security information">
          <a href="#framework">Our framework</a><a href="#gamateams">GAMA Teams</a><a href="#recovery">Recovery</a><a href="#requests">Your information</a>
        </nav>

        <section id="framework" className={styles.section} aria-labelledby="framework-title">
          <p className={styles.eyebrow}>A practical foundation</p>
          <h2 id="framework-title">What GAMA Shield means</h2>
          <p>GAMA Shield is the <strong>GAMA Dynamics Security &amp; Privacy Framework</strong>. It brings together an engineering standard, reusable information components, product verification records and public information.</p>
          <p>Security controls live in each product and its supporting infrastructure. The shield opens information; the icon itself does not provide security. GAMA Shield is an internal framework, not an independent certification or public security rating.</p>
          <p>We build forward. New products should adopt the approved applicable baseline during development. Existing GAMA applications are not automatically covered or represented as adopted.</p>
        </section>

        <section id="gamateams" className={styles.section} aria-labelledby="teams-title">
          <div className={styles.productHeading}><div><p className={styles.eyebrow}>First implementation candidate</p><h2 id="teams-title">GAMA Teams</h2></div><span className={styles.status}>Implementation candidate</span></div>
          <p>GAMA Teams is the first product being verified against our B1 baseline. Adoption is incomplete while recovery and privileged-access arrangements are resolved and the owner reviews the evidence. No product is currently represented here as fully adopted.</p>
          <div className={styles.protections}>{protections.map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div>
          <h3>What information the product handles</h3>
          <p>Business and employee details, optional contacts, working capacity, imported orders, articles and serial numbers, assignments, recorded activity and actual durations may form part of operational records. Authorised Managers can review business operations; workers receive their employee-scoped Personal Workspace.</p>
          <p>Planning uses deterministic logic and recorded evidence, without sending operational records to an external generative AI service. GT includes no advertising or analytics trackers. Email providers use delivery and abuse-screening subprocessors.</p>
          <h3>Our infrastructure providers and locations</h3>
          <div className={styles.tableWrap}><table><caption>GAMA Teams processing overview</caption><thead><tr><th scope="col">Provider</th><th scope="col">Purpose</th><th scope="col">Location information</th></tr></thead><tbody>
            <tr><th scope="row">Vercel</th><td>Web application and delivery</td><td>Application runtime configured in Sydney; global delivery and provider processing.</td></tr>
            <tr><th scope="row">Railway</th><td>Operations API and PostgreSQL; separate GAMA Identity service</td><td>GT operational records in Singapore. Canonical account and access records in US West.</td></tr>
            <tr><th scope="row">Resend</th><td>Transactional invitations and account email</td><td>Email content and delivery records stored in the United States.</td></tr>
            <tr><th scope="row">Apple / Google</th><td>Optional sign-in</td><td>The selected provider processes its own authentication flow.</td></tr>
          </tbody></table></div>
          <p className={styles.secondary}>A configured runtime or storage region is not an Australian-only residency promise. Provider processing and subprocessors can involve other locations. Provider security statements are distinct from controls we verify in GT.</p>
          <p className={styles.sources}>Provider information: <a href="https://vercel.com/docs/security/compliance">Vercel security</a> · <a href="https://docs.railway.com/enterprise/security">Railway security</a> · <a href="https://resend.com/security/gdpr">Resend data processing</a></p>
        </section>

        <section id="recovery" className={styles.section} aria-labelledby="recovery-title">
          <p className={styles.eyebrow}>Honest limits</p><h2 id="recovery-title">Backups help. Recovery takes care.</h2>
          <p>GT operational backups are scheduled and encrypted. The rolling policy retains up to six completed daily archives; separately controlled release and recovery material may also exist. Backup availability must be verified.</p>
          <ul><li>Recovery is manual and depends on usable archives and recovery material.</li><li>Recent records may be lost if created after the latest usable archive.</li><li>Canonical GAMA Identity recovery coverage is under separate review; GT operational archives do not contain the account database.</li><li>We do not guarantee uninterrupted availability, successful daily backups, recovery times or complete recovery.</li></ul>
          <p>Keep copies of important source records. This complements our responsibility to protect and operate the service; it does not replace it.</p>
        </section>

        <section id="requests" className={styles.section} aria-labelledby="requests-title">
          <p className={styles.eyebrow}>Your information</p><h2 id="requests-title">Understand, export, ask.</h2>
          <p>An authorised GT Manager can obtain an organisation-scoped operational export. It includes personal and historical information, so it should be stored and shared securely. It excludes account credentials, other businesses and the separate canonical Identity database. Larger and account-specific requests require assisted review.</p>
          <p>Cancelling work preserves valid execution and learning history. Privacy, retention, correction and deletion requests are reviewed separately after verifying the requester and scope. We explain records that need to be retained and why; we do not promise immediate erasure from every audit record or backup.</p>
          <p>Protect your account with a unique password, keep invitation links private and sign out on shared devices. Use additional account protections offered by your sign-in provider.</p>
          <a className={styles.noticeLink} href="https://gamateams.gamadynamics.com.au/privacy">Read the GAMA Teams privacy notice</a>
        </section>

        <section className={styles.contact} aria-labelledby="contact-title"><h2 id="contact-title">A question or a security concern?</h2><p>Contact <a href="mailto:support@gamadynamics.com.au">support@gamadynamics.com.au</a>. Jorge Albarracin monitors this address and coordinates security reports. We do not promise continuous coverage or a fixed response time.</p><p>Include the product, time and a safe description of the issue. Please do not email passwords, private invitation links, customer exports or recovery keys.</p></section>
        <footer className={styles.footer}><p>We work every day to earn your trust and provide you with a better, safer experience.</p><Link href="/">GAMA Dynamics</Link><span>GAMA Shield · Security &amp; privacy</span></footer>
      </main>
    </div>
  );
}

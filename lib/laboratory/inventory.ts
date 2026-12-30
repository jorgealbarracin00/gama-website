export const connectedProducts = [
  { slug: 'dunnymaster', name: 'DunnyMaster', status: 'Available on the App Store', description: 'The existing toilet-break timer and its own public website.', href: 'https://dunnymaster.gamadynamics.com.au', label: 'Product website', action: { href: 'https://apps.apple.com/au/app/dunnymaster/id6819902112', label: 'App Store' } },
  { slug: 'michael', name: 'Michael the Serial Hunter', status: 'Public web app / PWA', description: 'Serial-number capture, human review, notebooks and export.', href: '/incubation/michael', label: 'Engineering field file', action: { href: 'https://michael.gamadynamics.com.au', label: 'Open Michael' } },
  { slug: 'gama-qa', name: 'GAMA QA', status: 'Native development / inspection system', description: 'An engineering field file about teaching and validating inspections.', href: '/incubation/gama-qa', label: 'Engineering field file' },
  { slug: 'gama-console', name: 'GAMA Console', status: 'Native development / coordination system', description: 'A field file about users, organisations, permissions and connected modules.', href: '/incubation/gama-console', label: 'Engineering field file' },
  { slug: 'simply-projects', name: 'Simply Projects', status: 'Existing product website', description: 'Its existing presentation is retained while current release evidence is confirmed.', href: 'https://simplyprojects.gamadynamics.com.au', label: 'Product website' },
  { slug: 'dosewindow', name: 'DoseWindow', status: 'Existing website / coming soon', description: 'Its existing presentation is retained. No relationship to TARA is assumed.', href: 'https://dosewindow.gamadynamics.com.au', label: 'Product website' },
] as const;

export const earlierResearch = [
  { slug: 'kasu-finance', name: 'KASU Finance', note: 'An earlier financial research record retained from the original source archive.' },
  { slug: 'tensland', name: 'Tensland', note: 'An earlier social-discovery concept retained from the original source archive.' },
  { slug: 'void', name: 'VOID', note: 'An earlier voice-interface concept retained from the original source archive.' },
  { slug: 'chronoflow', name: 'ChronoFlow', note: 'An internal temporal-engine research record retained from the original source archive.' },
  { slug: 'gamarepair', name: 'Gama Repair', note: 'A historical project reference, also retained in the existing Ideas Vault.' },
  { slug: 'expensetrackwatch', name: 'ExpenseTrackWatch', note: 'A historical name retained in the original presentation source.' },
] as const;

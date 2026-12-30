import {Released} from '@/components/market/Market';
import SpecimenFieldNotes from "@/components/laboratory/SpecimenFieldNotes";
import type { Metadata } from 'next';
import TaraFile from '@/components/specimen/TaraFile';
import { getSpecimen, specimenPath } from '@/lib/specimens/registry';
const specimen = getSpecimen('tara');
const origin = 'https://gamadynamics.com.au';
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "How TARA tracks timed reminders on iPhone and iPad",
  description: "See how TARA handles fixed times and repeating intervals. Explore the design behind its reminder history and get the free iPhone and iPad app.",
  alternates: { canonical: `${origin}${specimenPath(specimen)}` },
  openGraph: { title: "How TARA tracks timed reminders on iPhone and iPad", description: "See how TARA handles fixed times and repeating intervals. Explore the design behind its reminder history and get the free iPhone and iPad app.",
    url: `${origin}${specimenPath(specimen)}`, type: 'article', images: [{ url: specimen.artwork.hero.src, width: specimen.artwork.hero.width, height: specimen.artwork.hero.height, alt: specimen.artwork.hero.alt }] },
  twitter: { card: 'summary_large_image', title: "How TARA tracks timed reminders on iPhone and iPad", description: "See how TARA handles fixed times and repeating intervals. Explore the design behind its reminder history and get the free iPhone and iPad app.", images: [specimen.artwork.hero.src] },
};
export default function TaraPage() { return <><Released slug="tara"/><SpecimenFieldNotes slug="tara"/><div id="specimen-history"><TaraFile specimen={specimen} /></div></>; }

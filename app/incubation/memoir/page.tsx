import {Released} from '@/components/market/Market';
import SpecimenFieldNotes from "@/components/laboratory/SpecimenFieldNotes";
import type { Metadata } from 'next';
import IncMemoir from '@/components/incubation/Inc_Memoir';
import { getSpecimen, specimenPath } from '@/lib/specimens/registry';

const specimen = getSpecimen('memoir');
const origin = 'https://gamadynamics.com.au';
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "How MemoirEchoes turns family stories into a book",
  description: "Follow the journey from a recorded memory and photo to a printable Living Book. Explore the design and see how MemoirEchoes uses Ink.",
  alternates: { canonical: `${origin}${specimenPath(specimen)}` },
  openGraph: { url: `${origin}${specimenPath(specimen)}`, type: 'article', title: "How MemoirEchoes turns family stories into a book", description: "Follow the journey from a recorded memory and photo to a printable Living Book. Explore the design and see how MemoirEchoes uses Ink.",
    images: [{ url: specimen.artwork.hero.src, width: 1536, height: 1024, alt: specimen.artwork.hero.alt }] },
};
export default function MemoirIncubationPage() { return <><Released slug="memoir"/><SpecimenFieldNotes slug="memoir"/><div id="specimen-history"><IncMemoir /></div></>; }

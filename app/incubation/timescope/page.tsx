import {Released} from '@/components/market/Market';
import SpecimenFieldNotes from "@/components/laboratory/SpecimenFieldNotes";
import type { Metadata } from 'next';
import TimeScopeFile from '@/components/specimen/TimeScopeFile';
import { timescope } from '@/lib/specimens/timescope';

const url = 'https://gamadynamics.com.au/incubation/timescope';

export const metadata: Metadata = {
  metadataBase: new URL('https://gamadynamics.com.au'),
  title: "Inside GAMA TimeScope’s local Mac app usage tracker",
  description: "See how a menu bar tracker turns app activity into individual sessions on your Mac. Explore the design and get the free Mac app.",
  alternates: { canonical: url },
  openGraph: {
    title: "Inside GAMA TimeScope’s local Mac app usage tracker",
    description: "See how a menu bar tracker turns app activity into individual sessions on your Mac. Explore the design and get the free Mac app.",
    url,
    type: 'article',
    images: [{ url: timescope.artwork.hero.src, width: 1536, height: 1024, alt: timescope.artwork.hero.alt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Inside GAMA TimeScope’s local Mac app usage tracker",
    description: "See how a menu bar tracker turns app activity into individual sessions on your Mac. Explore the design and get the free Mac app.",
    images: [timescope.artwork.hero.src],
  },
};

export default function Page() {
  return <><Released slug="timescope"/><SpecimenFieldNotes slug="timescope"/><div id="specimen-history"><TimeScopeFile /></div></>;
}

import {Released} from '@/components/market/Market';
import SpecimenFieldNotes from "@/components/laboratory/SpecimenFieldNotes";
import type { Metadata } from "next";
import Inc_GroceryMaster from "@/components/incubation/Inc_GroceryMaster";
import { getSpecimen, specimenPath } from "@/lib/specimens/registry";

export function generateMetadata(): Metadata {
  const specimen = getSpecimen("grocerymaster");
  if (!specimen) throw new Error("GroceryMaster specimen record is missing");
  const title = "How GroceryMaster connects pantry and shopping lists";
  const url = `https://gamadynamics.com.au${specimenPath(specimen)}`;
  return {
    title,
    description: "Follow a pantry staple from a shared household list to Shopping Mode. Explore the design, use solo lists free or see how one member pays for sharing.",
    alternates: { canonical: url },
    openGraph: { title, description: "Follow a pantry staple from a shared household list to Shopping Mode. Explore the design, use solo lists free or see how one member pays for sharing.", url, type: "article", images: [{ url: `https://gamadynamics.com.au${specimen.artwork.hero.src}`, width: specimen.artwork.hero.width, height: specimen.artwork.hero.height, alt: specimen.artwork.hero.alt }] },
    twitter: { card: "summary_large_image", title, description: "Follow a pantry staple from a shared household list to Shopping Mode. Explore the design, use solo lists free or see how one member pays for sharing.", images: [`https://gamadynamics.com.au${specimen.artwork.hero.src}`] },
  };
}

export default function Page() {
  return <><Released slug="grocerymaster"/><SpecimenFieldNotes slug="grocerymaster"/><div id="specimen-history"><Inc_GroceryMaster /></div></>;
}

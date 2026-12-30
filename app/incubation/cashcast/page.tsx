import {Released} from '@/components/market/Market';
import type { Metadata } from 'next';
import CashCastFile from '@/components/specimen/CashCastFile';
import { cashcast } from '@/lib/specimens/cashcast';
const url='https://gamadynamics.com.au/incubation/cashcast';
export const metadata:Metadata={metadataBase:new URL('https://gamadynamics.com.au'),title: "How CashCast maps monthly bills to fortnightly pay",description: "See why a bill date can change the low point between paydays. Try the free fortnightly balance planner and explore how CashCast forecasts cash flow.",alternates:{canonical:url},openGraph:{title: "How CashCast maps monthly bills to fortnightly pay",description: "See why a bill date can change the low point between paydays. Try the free fortnightly balance planner and explore how CashCast forecasts cash flow.",url,type:'article',images:[{url:cashcast.artwork.hero.src,width:1536,height:1024,alt:cashcast.artwork.hero.alt}]},twitter:{card:'summary_large_image',title: "How CashCast maps monthly bills to fortnightly pay",description: "See why a bill date can change the low point between paydays. Try the free fortnightly balance planner and explore how CashCast forecasts cash flow.",images:[cashcast.artwork.hero.src]}};
export default function Page(){return <><Released slug="cashcast"/><CashCastFile/></>;}

import type { Metadata } from "next"

export function pageInfo(title:string, description:string, path=""):Metadata {
  const url="/games/parachute"+path
  const images=[{url:"/games/parachute/skies.jpg",width:1024,height:1536,alt:"Parachutists over a valley at dawn"}]
  return {title,description,alternates:{canonical:url},openGraph:{title,description,type:"website",url,images},twitter:{card:"summary_large_image",title,description,images}}
}
export function Contact() {
  return <a href="mailto:support@gamadynamics.com.au?subject=%5BPARACHUTE%5D%20Customer%20Support">support@gamadynamics.com.au</a>
}

import type { NextConfig } from "next";

import entries from "./registry/products.json"
const game = entries.find(p=>p.id==="wings")!
const nextConfig: NextConfig = {
  // Trusted Identity web clients accept an origin only. The URL fragment
  // containing the single-use token remains client-side across this redirect.
  async redirects(){
    const channel=game.channels.find(c=>"web" in c)
    if (!channel || !("web" in channel)) throw Error("Missing Web channel")
    const {base}=channel.web as {base:string}
    return ["verify-email","reset-password"].map(code=>({
      source:"/auth/"+code,destination:base+"?action="+code.split("-")[0],permanent:false
    }))
  },
  turbopack: { root: process.cwd() },
  images: { qualities: [70, 75] },
};

export default nextConfig;

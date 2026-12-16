import type { NextConfig } from "next";
import { labPagesEnabled, listingsMapEnabled } from "./lib/features";

const config: NextConfig = {
  // Self-hosted on the AWS server (node .next/standalone/server.js). Vercel ignores this.
  output: "standalone",
  // Written into the code at build time, so hidden text is dropped from the files browsers download.
  env: { NEXT_PUBLIC_LISTINGS_MAP: listingsMapEnabled ? "on" : "off" },
  async redirects() {
    return [{ source: "/sale", destination: "/listings?type=sale", permanent: true }];
  },
  // Hidden pages answer 404 before their code runs: the target path does not exist.
  async rewrites() {
    const hidden = [...(listingsMapEnabled ? [] : ["/map"]), ...(labPagesEnabled ? [] : ["/lab/:path*"])];
    return { beforeFiles: hidden.map(source => ({ source, destination: "/hidden-page" })), afterFiles: [], fallback: [] };
  },
};

export default config;

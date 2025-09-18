import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  // env: {
  //   GITHUB_ID: "Ov23li1sfevmtdFkH0cu",
  //   GITHUB_SECRET: "0ed5e37d972edeafe0c26a314e872e21aa1ef3a1",
  // },

  images: {
    remotePatterns: [{ hostname: "avatars.githubusercontent.com" }],
  },
};

export default nextConfig;

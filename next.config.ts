import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Plain static files in `out/` for Cloudflare Pages: the site has no server code (the quote form posts to Google Apps Script).
  output: "export",
};

export default nextConfig;

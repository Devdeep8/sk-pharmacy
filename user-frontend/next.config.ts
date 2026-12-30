import type { NextConfig } from "next";

// The demo is static: every page is generated at build time into `out/`,
// so a small shop can host it as plain files on any cheap or free host.
// Pages that would need a server (customer accounts, a live stock list, or
// a real enquiry form instead of WhatsApp) mean removing `output: "export"`
// here and switching those pages to server actions — see README.md.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // No photographs ship with the demo. If the shop supplies photos later,
  // unoptimized images keep the static export working; swap in an image
  // loader if the photos then need optimizing.
  images: { unoptimized: true },
};

export default nextConfig;

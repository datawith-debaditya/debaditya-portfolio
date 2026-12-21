/** @type {import('next').NextConfig} */
const nextConfig = {
  // Builds plain static files into out/, so any host can serve the site.
  output: 'export',
  // Relative asset paths, only for previews that are not served from a domain root.
  assetPrefix: process.env.RELATIVE_ASSETS ? './' : undefined,
};

export default nextConfig;

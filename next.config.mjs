/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: deploy the /out folder to Vercel, Netlify, Azure Static Web Apps, GitHub Pages or any web host.
  output: "export",
  images: { unoptimized: true }, // images are pre-optimised WebP in /public
  trailingSlash: true,
  reactStrictMode: true,
};
export default nextConfig;

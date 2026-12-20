/** @type {import('next').NextConfig} */
// NEXT_BASE_PATH lets the same code deploy at a domain root (Vercel/Netlify) or a sub-path (GitHub Pages: /jazy-portfolio).
const basePath = process.env.NEXT_BASE_PATH || "";
const nextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};
export default nextConfig;

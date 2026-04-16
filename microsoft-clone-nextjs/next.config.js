/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true } // using <img> tags, but keep images workable
};
module.exports = nextConfig;

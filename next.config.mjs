// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
  
    // For `next export`
    output: 'export',
    images: { unoptimized: true }, // required if you use <Image />
    trailingSlash: true,           // optional but often useful for static hosting
  };
  
  export default nextConfig;
  
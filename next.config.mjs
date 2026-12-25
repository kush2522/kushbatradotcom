/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Forge demos: static sites in public/website/<slug>/ (on their own website/<slug> branch).
  // Map clean URLs to their index.html. These run after real files, so assets are served directly.
  async rewrites() {
    return [
      { source: "/website/:site", destination: "/website/:site/index.html" },
      { source: "/website/:site/:path+", destination: "/website/:site/:path+/index.html" },
    ];
  },
  async redirects() {
    return [
      { source: "/demos", destination: "/case-studies", permanent: true },
      { source: "/video-resume", destination: "/about", permanent: true },
      { source: "/services", destination: "/products", permanent: true },
      { source: "/offerings", destination: "/products", permanent: true },
      { source: "/book", destination: "/contact", permanent: false },
    ];
  },
};

export default nextConfig;

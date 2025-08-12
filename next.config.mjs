/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    domains: ['placeholder.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Remove output: 'export' for Vercel deployment
  // output: 'export',
  
  // Remove trailingSlash for better Vercel compatibility
  // trailingSlash: true,
  
  // Remove experimental.images (deprecated)
  // experimental: {
  //   images: {
  //     unoptimized: true,
  //   },
  // },
  
  // Remove exportPathMap (not compatible with app directory)
  // exportPathMap: async function () {
  //   return {
  //     '/': { page: '/' },
  //   };
  // },
}

export default nextConfig

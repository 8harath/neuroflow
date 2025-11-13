/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable strict mode for better error detection
  reactStrictMode: true,

  // Enforce TypeScript and ESLint checks during builds
  eslint: {
    ignoreDuringBuilds: false,
  },
  typescript: {
    ignoreBuildErrors: false,
  },

  // Enable image optimization for better performance
  images: {
    unoptimized: false,
    remotePatterns: [],
  },

  // Remove powered-by header for security
  poweredByHeader: false,

  // Enable compression
  compress: true,

  // Disable source maps in production for security
  productionBrowserSourceMaps: false,
}

export default nextConfig

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* AWS-optimized configuration */
  reactStrictMode: true,
  swcMinify: true,
  
  // Optional: Enable static export if you want to deploy to S3 + CloudFront
  // output: 'export',
  
  // Optimize images for production
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    unoptimized: process.env.NEXT_PUBLIC_UNOPTIMIZED_IMAGES === 'true',
  },

  // Compression and performance
  compress: true,
  
  // Environment variables
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
  },

  // Headers for security and performance
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      },
      {
        source: '/:path*',
        has: [{ type: 'query', key: 'v' }],
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable'
          }
        ]
      }
    ];
  },

  // Redirects if needed
  async redirects() {
    return [
      {
        source: '/SuyashResume.pdf',
        destination: '/Suyash_Verma_MLDL_Engineer_Resume.pdf',
        permanent: true
      }
    ];
  },

  // Build configuration
  productionBrowserSourceMaps: false,
};

export default nextConfig;

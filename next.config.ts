import type { NextConfig } from "next";

const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    workerThreads: false,
    cpus: 2,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'i.pravatar.cc' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: '*.supabase.co' },
    ],
  },
  async redirects() {
    return [
      {
        source: '/master-admin/:path*',
        destination: '/dashboard/admin/:path*',
        permanent: true,
      },
      {
        source: '/seller-dashboard/:path*',
        destination: '/dashboard/seller/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig as any;

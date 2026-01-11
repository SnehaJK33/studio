import type {NextConfig} from 'next';
require('dotenv').config({ path: './.env' });

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  env: {
    NEXT_PUBLIC_FIREBASE_API_KEY: "xxx",
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: "xxx",
    NEXT_PUBLIC_FIREBASE_PROJECT_ID: "xxx",
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: "xxx",
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: "xxx",
    NEXT_PUBLIC_FIREBASE_APP_ID: "xxx",
  }
};

export default nextConfig;

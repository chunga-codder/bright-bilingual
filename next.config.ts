import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/dtlhwfewd/**', // Autorise uniquement les fichiers de ton propre compte Cloudinary
      },
    ],
  },
};

export default nextConfig;
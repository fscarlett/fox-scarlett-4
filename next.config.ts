import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL('https://placehold.co/600x400/**'),
      new URL('https://res.cloudinary.com/foxscarlett/image/upload/**'),
    ],
  },
}

export default nextConfig

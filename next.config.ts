/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // Optimized for Appwrite Sites container environment
  images: {
    unoptimized: true, // Simplifies image handling for static exports/standalone
  },
};

module.exports = nextConfig;
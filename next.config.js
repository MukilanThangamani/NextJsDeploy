/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Allows Docker to serve the app correctly
  experimental: {
    outputFileTracingRoot: undefined,
  },
};

module.exports = nextConfig;

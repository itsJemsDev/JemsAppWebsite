/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/Jems.apk",
        destination: "/api/download",
      },
    ];
  },
};

export default nextConfig;

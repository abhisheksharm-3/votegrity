/**
 * Next.js configuration.
 * Image optimization is off because its remote code execution fixes were never released for Next.js 14.
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  images: { unoptimized: true },
};

export default nextConfig;

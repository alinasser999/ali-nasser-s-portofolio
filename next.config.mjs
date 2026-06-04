/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lint is run separately via `npm run lint`; never block production builds on it.
  eslint: { ignoreDuringBuilds: true },
  // A stray package-lock.json in the home dir confuses Next's workspace-root
  // inference; pin tracing to this project.
  outputFileTracingRoot: import.meta.dirname,
  // Declare the next/image qualities we actually use (required in Next 16).
  images: { qualities: [90, 95] },
};

export default nextConfig;

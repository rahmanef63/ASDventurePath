import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next 16 enables Turbopack by default and refuses a bare `webpack` config.
  // The SVG rule moves to a Turbopack rule; webpack is kept only for `next build --webpack`.
  turbopack: {
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },
  // `eslint.ignoreDuringBuilds` was removed in Next 16; `next lint` is gone too.
  // Lint is a separate `bun run lint` step now.
  images: { unoptimized: true },
};

export default nextConfig;

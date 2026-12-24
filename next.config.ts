import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export", // site estático
  trailingSlash: true,
  basePath: process.env.PAGES_BASE_PATH || "", // path usado no endereço de arquivos
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

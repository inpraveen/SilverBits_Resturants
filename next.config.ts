import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Keep the native SQLite module out of the server bundle so it loads
     correctly under `next start` in production (Render, etc.). */
  serverExternalPackages: ["better-sqlite3"],
};

export default nextConfig;

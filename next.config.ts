import type { NextConfig } from "next";

/**
 * Supabase Storage is the host for user uploads (avatars, logos, project
 * shots). The hostname is derived from NEXT_PUBLIC_SUPABASE_URL so dev,
 * preview and production each allow their own project without a code change.
 */
const supabaseHost = (() => {
  const raw = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!raw) return undefined;
  try {
    return new URL(raw).hostname;
  } catch {
    return undefined;
  }
})();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      ...(supabaseHost
        ? ([
            {
              protocol: "https" as const,
              hostname: supabaseHost,
              pathname: "/storage/v1/object/public/**",
            },
          ])
        : []),
      // demo / sample portfolios shipped with the gallery
      { protocol: "https", hostname: "images.unsplash.com" },
      // Google account pictures, for the signed-in user's avatar
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
};

export default nextConfig;

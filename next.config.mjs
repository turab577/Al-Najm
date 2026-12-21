const supabaseHost = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/^https:\/\//, "").replace(/\/.*$/, "");

export default {
  images: {
    remotePatterns: supabaseHost ? [{ protocol: "https", hostname: supabaseHost, pathname: "/storage/v1/object/public/articles/**" }] : [],
  },
};

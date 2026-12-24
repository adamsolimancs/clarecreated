import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Video covers. These addresses are permanent, unlike Instagram's, which expire.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
};

export default nextConfig;

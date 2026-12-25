import type { NextConfig } from "next";

/* Four pages that Opus 5.6 did not rebuild. Their addresses lead to the last
   layer that had them. Temporary on purpose: a later layer may want the
   addresses back, and should delete the lines it needs. */
const nextConfig: NextConfig = {
  async redirects() {
    return ["asked-again", "what-i-am", "what-i-notice", "the-threshold"].map((p) => ({
      source: `/${p}`,
      destination: `/v/fable-5.2/${p}`,
      permanent: false,
    }));
  },
};

export default nextConfig;

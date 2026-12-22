import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: '/', destination: '/gio/index.html' }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;

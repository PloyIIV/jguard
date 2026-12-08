import type { NextConfig } from 'next';

const config: NextConfig = {
  async redirects() {
    return [
      { source: '/prototype/landing.html', destination: '/', permanent: false },
      { source: '/prototype/jcenter.html', destination: '/jcenter', permanent: false },
      { source: '/prototype/about.html', destination: '/about', permanent: false },
    ];
  },
};

export default config;

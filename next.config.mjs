/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/PHOTO/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/VIDEO/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/logo-agafay-ecolodge.webp',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self), interest-cohort=()',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Legacy WordPress URLs (301)
      { source: '/gallery', destination: '/galerie/', permanent: true },
      { source: '/gallery/', destination: '/galerie/', permanent: true },
      { source: '/day-pass-agafay-ecolodge', destination: '/pass-journee/', permanent: true },
      { source: '/day-pass-agafay-ecolodge/', destination: '/pass-journee/', permanent: true },
      { source: '/en/about', destination: '/en/a-propos/', permanent: true },
      { source: '/en/about/', destination: '/en/a-propos/', permanent: true },
      // Legacy Rosa / Spanish WordPress URLs -> Agafay Ecolodge URLs (301)
      { source: '/allhoteles', destination: '/lodges/', permanent: true },
      { source: '/allhoteles/:path*', destination: '/lodges/', permanent: true },
      { source: '/experiencias', destination: '/experiences/', permanent: true },
      { source: '/experiencias/:path*', destination: '/experiences/', permanent: true },
      { source: '/acerca-de', destination: '/a-propos/', permanent: true },
      { source: '/galeria', destination: '/galerie/', permanent: true },
      { source: '/magazine', destination: '/blog/', permanent: true },
      { source: '/allgastronomia', destination: '/restaurant/', permanent: true },
      // Legacy typo URLs from old site inventory (301)
      { source: '/pass-soire', destination: '/pass-soiree/', permanent: true },
      { source: '/pass-journe', destination: '/pass-journee/', permanent: true },
      { source: '/hebergements', destination: '/lodges/', permanent: true },
      { source: '/chambres', destination: '/lodges/', permanent: true },
      { source: '/activites', destination: '/experiences/', permanent: true },
      { source: '/culinarium', destination: '/restaurant/', permanent: true },
      { source: '/reservation', destination: '/contact/#agf-booking', permanent: true },
      { source: '/reserver', destination: '/contact/#agf-booking', permanent: true },
    ];
  },
};

export default nextConfig;

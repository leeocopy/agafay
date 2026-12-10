/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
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


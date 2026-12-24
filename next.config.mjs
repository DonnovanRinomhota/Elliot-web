/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Old addresses, kept as redirects so existing links still land on the
  // right page. The Product page became Features in December 2026.
  async redirects() {
    return [
      { source: "/solutions", destination: "/features", permanent: true },
      { source: "/industries", destination: "/industries/real-estate", permanent: true },
      { source: "/product", destination: "/features", permanent: true },
      { source: "/pl/produkt", destination: "/pl/funkcje", permanent: true },
    ];
  },
};

export default nextConfig;

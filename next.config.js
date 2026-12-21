/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['t.me', 'api.telegram.org'],
  },
  experimental: {
    serverActions: true,
  },
  output: 'standalone',
}

module.exports = nextConfig

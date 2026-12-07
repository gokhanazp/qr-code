import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

// next-intl plugin'i yapılandır
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  // React Strict Mode - development'ta performance hatalarını önlemek için kapalı
  reactStrictMode: false,

  // Görsel optimizasyonu
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  // Deneysel özellikler
  experimental: {
    // Sunucu eylemleri için
  },
};

export default withNextIntl(nextConfig);

// Cloudflare (OpenNext) - yerel geliştirmede binding'lere erişim için
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();

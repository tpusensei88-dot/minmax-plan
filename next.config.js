/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',       // ←静的エクスポート
  trailingSlash: true,    // ←静的ホスティングでの404回避に有利（/path/ → /path/index.html）
  images: { unoptimized: true }, // Next/Imageの最適化を無効化（export運用の定石）
  distDir: 'out',
  // Pages Router用設定
  reactStrictMode: true,
  // 静的エクスポート時の最適化
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // アセットパスの最適化
  assetPrefix: '',
};
module.exports = nextConfig;

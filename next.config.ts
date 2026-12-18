import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // LAN内のスマホ等から開発サーバーにアクセスするためのホスト（開発時のみ有効、本番ビルドには影響しない）
  // 値は .env.local の DEV_ORIGIN（例: 192.168.3.54）で各自設定する
  allowedDevOrigins: process.env.DEV_ORIGIN ? [process.env.DEV_ORIGIN] : [],
};

export default nextConfig;

import type { Metadata, Viewport } from "next";
import { BottomNav } from "@/app/components/BottomNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "English Routine",
  description:
    "自分の興味を英語で広げる。AIが毎日あなたに合った素材をキュレーション。",
  openGraph: {
    title: "English Routine",
    description: "自分の興味を英語で広げる毎日の習慣",
    siteName: "English Routine",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "English Routine",
    description: "自分の興味を英語で広げる毎日の習慣",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "English",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#020617",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body>
        <div className="w-full max-w-[480px] px-4 pt-6 pb-24">
          {children}
        </div>
        <BottomNav />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js');
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "단꿈 원가율 계산기",
  description: "음식점 메뉴 원가율 관리 도구 by 단꿈TV",
  appleWebApp: { capable: true, title: "원가율계산기", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = { themeColor: "#0f1117" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {children}
        <script src="/install-guide.js" data-name="원가율계산기" data-icon="/icon-192.png" data-color="#6E45E0" defer />
      </body>
    </html>
  );
}

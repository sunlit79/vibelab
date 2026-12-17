import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VibeLab",
  description: "AI 바이브 코딩으로 만든 결과물을 배포하고 확인하는 실험 공간",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

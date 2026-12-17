import "./globals.css";

export const metadata = {
  title: "VibeLab",
  description: "AI 바이브 코딩으로 만든 결과물을 배포하고 확인하는 실험 공간",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

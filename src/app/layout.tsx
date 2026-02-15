import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "시호일일 — 오늘의 감성 글귀",
  description:
    "좋은 날을 기다리기보다, 좋음의 마음으로 매일을 살아가는 삶의 태도. 시호일일이 전하는 오늘의 한 마디.",
  openGraph: {
    title: "시호일일 — 오늘의 감성 글귀",
    description: "시호일일이 전하는 오늘의 한 마디",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

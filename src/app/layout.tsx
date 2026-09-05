import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "hanumoka",
  description: "hanumoka 백엔드 모듈 시연 화면",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

import './globals.css';
import Header from '@/components/Header';

// W3-5. 공통 메타데이터 — 하위 페이지 제목이 %s 자리에 들어간다
export const metadata = {
  title: {
    default: '나의 책장',
    template: '%s | 나의 책장',
  },
  description: '읽은 책과 읽고 싶은 책을 장르별로 정리하는 나의 책장',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}

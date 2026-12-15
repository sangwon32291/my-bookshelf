import Link from 'next/link';

export const metadata = {
  title: '소개', // → "소개 | 나의 책장"
};

export default function AboutPage() {
  return (
    <main>
      <h1 className="page-title">나의 책장 소개</h1>
      <section className="panel">
        <p>
          React 입문부터 2단계 3주차까지 배운 내용으로 만든 개인 책장입니다.
          책 제목 검색, 장르 탭, 읽음 표시, 별점 기록, 책 추가·삭제를 할 수 있고,
          기록은 이 브라우저(localStorage)에 저장되어 새로고침해도 남습니다.
        </p>
        <p className="muted">
          도서 데이터 API: <Link href="/api/books">/api/books</Link> ·{' '}
          <Link href="/api/books?genre=it">/api/books?genre=it</Link>
        </p>
      </section>
    </main>
  );
}

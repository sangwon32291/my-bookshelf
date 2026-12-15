import { getBooks } from '@/lib/books';
import BookShelfNoSSR from '@/components/BookShelfNoSSR';

// 책장 메인 — Server Component가 데이터를 가져와 Props로 내려준다
export default async function Home() {
  const books = await getBooks();

  return (
    <main>
      <h1 className="page-title">나의 책장</h1>
      <p className="sub">읽은 책과 읽고 싶은 책을 장르별로 정리하고, 읽음 상태와 별점을 기록합니다.</p>
      <BookShelfNoSSR initialBooks={books} />
    </main>
  );
}

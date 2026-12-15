import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import books, { genres } from '@/data/books';
import { getBook } from '@/lib/books';

// W3-5. 빌드할 때 미리 만들어 둘 주소: /books/1 ~ /books/8
export function generateStaticParams() {
  return books.map((book) => ({ id: String(book.id) }));
}

// W3-5. 책마다 다른 탭 제목
export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = await getBook(id);
  return { title: book ? book.title : '없는 책' };
}

export default function BookDetailPage({ params }) {
  return (
    <main>
      <Link href="/" className="back">← 책장으로</Link>
      <Suspense fallback={<p className="empty">📚 불러오는 중...</p>}>
        <BookDetail params={params} />
      </Suspense>
    </main>
  );
}

// W3-2. 장르 · 제목 · 저자 · 별점 · 소개
async function BookDetail({ params }) {
  const { id } = await params; // 주소의 [id] (문자열)
  const book = await getBook(id);

  if (!book) notFound(); // 없는 번호 → not-found.js

  const genre = genres.find((g) => g.key === book.genre);
  const stars = '★'.repeat(book.rating) + '☆'.repeat(5 - book.rating);

  return (
    <article className="detail">
      <p className="detail-genre">{genre?.label}</p>
      <h1>
        {book.title}
        {book.isBest && <span className="best">BEST</span>}
      </h1>
      <p className="author">{book.author}</p>
      <p className="detail-stars" aria-label={`별점 ${book.rating}점`}>{stars}</p>
      <p className="detail-desc">{book.desc}</p>
      <p className="muted">※ 읽음 상태와 별점 변경은 책장 화면에서 기록됩니다.</p>
    </article>
  );
}

'use client';

import dynamic from 'next/dynamic';

// ssr: false → localStorage를 쓰는 책장은 서버에서 그리지 않고 브라우저에서만 그린다 (루나 카페 실습14)
const BookShelf = dynamic(() => import('@/components/BookShelf'), {
  ssr: false,
  loading: () => <p className="empty">책장을 불러오는 중...</p>,
});

export default function BookShelfNoSSR({ initialBooks }) {
  return <BookShelf initialBooks={initialBooks} />;
}

import books from '@/data/books';

// 실제 서비스라면 여기서 DB나 외부 API를 호출한다.
// 루나 카페 실습18·19처럼 "느린 서버"를 흉내 내고 'use cache'로 결과를 캐시한다.
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getBooks() {
  'use cache';
  await delay(1000);
  return books;
}

export async function getBook(id) {
  'use cache';
  await delay(800);
  return books.find((book) => book.id === Number(id));
}

import books from '@/data/books';

// W3-4. 도서 API — GET /api/books, /api/books?genre=it
export async function GET(request) {
  const genre = request.nextUrl.searchParams.get('genre');
  const result = genre ? books.filter((book) => book.genre === genre) : books;
  return Response.json(result);
}

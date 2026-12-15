import BookCard from './BookCard';

// R4. 장르 이름(label)과 책 배열(books)을 Props로 받아 map으로 BookCard 출력
export default function GenreSection({ label, books = [] }) {
  return (
    <section className="genre">
      <h2>
        {label} <span className="count">({books.length})</span>
      </h2>

      {/* R5. 책이 0권이면 안내 문구 (? :) */}
      {books.length === 0 ? (
        <p className="empty">아직 등록된 책이 없습니다.</p>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard key={book.id} {...book} />
          ))}
        </div>
      )}
    </section>
  );
}

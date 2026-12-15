import BookCard from './BookCard';

// 장르 섹션 — 장르 이름과 책 배열을 Props로 받아 map으로 BookCard 출력
// 받은 함수들은 쓰지 않고 BookCard에 그대로 건네준다 (Props drilling, 2~3단계)
export default function GenreSection({ label, books = [], onToggleRead, onChangeRating, onDelete }) {
  return (
    <section className="genre">
      <h2>
        {label} <span className="count">({books.length})</span>
      </h2>

      {books.length === 0 ? (
        <p className="empty">아직 등록된 책이 없습니다.</p>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              {...book}
              onToggleRead={onToggleRead}
              onChangeRating={onChangeRating}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

import books from '@/data/books';
import GenreSection from '@/components/GenreSection';

// 장르 목록 — key는 데이터의 genre 값, label은 화면에 보일 이름
const genres = [
  { key: 'novel', label: '📖 소설' },
  { key: 'essay', label: '✍️ 에세이' },
  { key: 'it', label: '💻 IT' },
  { key: 'poem', label: '🌸 시' },
];

export default function Home() {
  // R6. 상단 통계 — filter + length
  const readBooks = books.filter((book) => book.isRead);
  const percent = books.length > 0
    ? Math.round((readBooks.length / books.length) * 100)
    : 0;

  // 도전 ①. 별점 5점인 책
  const topBooks = books.filter((book) => book.rating === 5);

  return (
    <main>
      <header className="page-head">
        <h1>📚 나의 책장</h1>
        <p className="sub">읽은 책과 읽고 싶은 책을 장르별로 정리했습니다.</p>
      </header>

      <div className="stats">
        <div className="stat">
          <span>전체</span>
          <b>{books.length}</b>권
        </div>
        <div className="stat">
          <span>다 읽은 책</span>
          <b>{readBooks.length}</b>권
        </div>
        <div className="stat">
          <span>독서 진행률</span>
          <b>{percent}</b>%
        </div>
      </div>

      {/* 도전 ②. 진행률 막대그래프 — style 객체로 width 지정 */}
      <div className="bar" aria-label={`독서 진행률 ${percent}%`}>
        <div className="bar-fill" style={{ width: `${percent}%` }} />
      </div>

      {/* 도전 ①. 5점 책이 있을 때만 표시 — 0 함정을 피하려고 비교식 사용 */}
      {topBooks.length > 0 && (
        <p className="notice">
          ⭐ 별점 5점 추천: {topBooks.map((book) => book.title).join(', ')}
        </p>
      )}

      {/* R5. 장르 목록을 map → 장르별로 filter한 책 배열을 전달 */}
      {genres.map((genre) => (
        <GenreSection
          key={genre.key}
          label={genre.label}
          books={books.filter((book) => book.genre === genre.key)}
        />
      ))}
    </main>
  );
}
